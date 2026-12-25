// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {bookSchema,patchSchema,listSchema,searchSchema}=require('../schemas/book');
// Подключаем пул PostgreSQL и общий класс ошибок.
const pool = require('../db');
const HttpError = require('../errors/HttpError');
const { idParam } = require('../schemas/book');
function checkId(id) {
  const parsed = idParam.safeParse(String(id));
  if (!parsed.success) throw new HttpError(404, 'Запись не найдена');
  return parsed.data;
}
function requireRow(result, message) {
  if (!result.rows.length) throw new HttpError(404, message);
  return result.rows[0];
}
// Определяем разрешённые столбцы; пользовательские значения всегда передаём параметрами.
const sorts = {id:'id', title:'title', price:'price', year:'year'};
const columns = ['title', 'author_id', 'year', 'price', 'in_stock'];
function asBook(row) { return {...row, price: Number(row.price)}; }
async function checkAuthor(id) {
  const result = await pool.query('SELECT id FROM authors WHERE id=$1', [id]);
  if (!result.rowCount) throw new HttpError(400, 'Автор не найден');
}
async function getAll({authorId, sort='id'}={}) {
  const col = Object.hasOwn(sorts, sort) ? sorts[sort] : 'id';
  const sql = 'SELECT * FROM books' + (authorId === undefined ? '' : ' WHERE author_id=$1') + ' ORDER BY ' + col + ', id';
  const result = await pool.query(sql, authorId === undefined ? [] : [authorId]);
  return result.rows.map(asBook);
}
async function getById(id) {
  return asBook(requireRow(await pool.query('SELECT * FROM books WHERE id=$1',[checkId(id)]), 'Книга не найдена'));
}
async function create(data) {
  await checkAuthor(data.author_id);
  const fields = columns.filter(c => Object.hasOwn(data,c));
  const values = fields.map(c => data[c]);
  const sql = 'INSERT INTO books ('+fields.join(', ')+') VALUES ('+fields.map((_,i)=>'$'+(i+1)).join(', ')+') RETURNING *';
  return asBook((await pool.query(sql,values)).rows[0]);
}
async function update(id,data) {
  const bookId = checkId(id);
  await getById(bookId);
  if (Object.hasOwn(data,'author_id')) await checkAuthor(data.author_id);
  const fields = columns.filter(c => Object.hasOwn(data,c));
  if (!fields.length) throw new HttpError(400,'Укажите хотя бы одно поле');
  const values = fields.map(c=>data[c]);
  const set = fields.map((c,i)=>c+'=$'+(i+1)).join(', ');
  return asBook(requireRow(await pool.query('UPDATE books SET '+set+' WHERE id=$'+(values.length+1)+' RETURNING *',[...values,bookId]), 'Книга не найдена'));
}
async function remove(id) {
  requireRow(await pool.query('DELETE FROM books WHERE id=$1 RETURNING id',[checkId(id)]),'Книга не найдена');
}
// Поиск: шаблон LIKE передаём как значение, а не как часть текста SQL.
async function search(title) {
  const result = await pool.query('SELECT * FROM books WHERE title ILIKE $1 ORDER BY id',['%'+title+'%']);
  return result.rows.map(asBook);
}

const S={getAll,getById,create,update,remove,search};
const C={
list:async (req,res)=>{ res.json(await S.getAll(req.validated.query)); },
search:async (req,res)=>{ res.json(await S.search(req.validated.query.title)); },
one:async (req,res)=>{ res.json(await S.getById(req.params.id)); },
create:async (req,res)=>{ res.status(201).json(await S.create(req.validated.body)); },
update:async (req,res)=>{ res.json(await S.update(req.params.id,req.validated.body)); },
remove:async (req,res)=>{ await S.remove(req.params.id); res.status(204).end(); }
};
router.get('/',validate(listSchema, 'query'),wrap(C.list));
router.get('/search',validate(searchSchema, 'query'),wrap(C.search));
router.get('/:id',wrap(C.one));
router.post('/',checkApiKey,validate(bookSchema),wrap(C.create));
router.put('/:id',checkApiKey,validate(bookSchema),wrap(C.update));
router.patch('/:id',checkApiKey,validate(patchSchema),wrap(C.update));
router.delete('/:id',checkApiKey,wrap(C.remove));
module.exports=router;
