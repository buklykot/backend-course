// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {entrySchema,entryPatchSchema}=require('../schemas/entry');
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
// Реализуем CRUD записей дневника и получение названий подборок.
const columns=['list_id','title','author','status','rating','notes'];
async function checkList(id) {
  if (!(await pool.query('SELECT id FROM reading_lists WHERE id=$1',[id])).rowCount) throw new HttpError(400,'Подборка не найдена');
}
async function getLists() { return (await pool.query('SELECT * FROM reading_lists ORDER BY id')).rows; }
async function getAll() {
  return (await pool.query('SELECT e.*, l.name AS list_name FROM reading_entries e JOIN reading_lists l ON l.id=e.list_id ORDER BY e.id')).rows;
}
async function getById(id) { return requireRow(await pool.query('SELECT * FROM reading_entries WHERE id=$1',[checkId(id)]),'Запись не найдена'); }
async function create(data) {
  await checkList(data.list_id);
  const fields=columns.filter(c=>Object.hasOwn(data,c));
  return (await pool.query('INSERT INTO reading_entries ('+fields.join(', ')+') VALUES ('+fields.map((_,i)=>'$'+(i+1)).join(', ')+') RETURNING *',fields.map(c=>data[c]))).rows[0];
}
async function update(id,data) {
  await getById(id);
  if (Object.hasOwn(data,'list_id')) await checkList(data.list_id);
  const fields=columns.filter(c=>Object.hasOwn(data,c));
  if (!fields.length) throw new HttpError(400,'Укажите хотя бы одно поле');
  const set=fields.map((c,i)=>c+'=$'+(i+1)).join(', ');
  return requireRow(await pool.query('UPDATE reading_entries SET '+set+' WHERE id=$'+(fields.length+1)+' RETURNING *',[...fields.map(c=>data[c]),checkId(id)]),'Запись не найдена');
}
async function remove(id) { requireRow(await pool.query('DELETE FROM reading_entries WHERE id=$1 RETURNING id',[checkId(id)]),'Запись не найдена'); }

const S={getLists,getAll,getById,create,update,remove};
const C={
lists:async (req,res)=>{ res.json(await S.getLists()); },
list:async (req,res)=>{ res.json(await S.getAll()); },
one:async (req,res)=>{ res.json(await S.getById(req.params.id)); },
create:async (req,res)=>{ res.status(201).json(await S.create(req.validated.body)); },
update:async (req,res)=>{ res.json(await S.update(req.params.id,req.validated.body)); },
remove:async (req,res)=>{ await S.remove(req.params.id); res.status(204).end(); }
};
router.get('/lists',wrap(C.lists));
router.get('/',wrap(C.list));
router.get('/:id',wrap(C.one));
router.post('/',checkApiKey,validate(entrySchema),wrap(C.create));
router.put('/:id',checkApiKey,validate(entrySchema),wrap(C.update));
router.patch('/:id',checkApiKey,validate(entryPatchSchema),wrap(C.update));
router.delete('/:id',checkApiKey,wrap(C.remove));
module.exports=router;
