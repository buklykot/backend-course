// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {withBookSchema}=require('../schemas/author');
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
// Создаём автора и первую книгу в одной транзакции на одном соединении.
async function getAll() { return (await pool.query('SELECT * FROM authors ORDER BY id')).rows; }
async function createWithBook(data) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const author = (await client.query('INSERT INTO authors(name,country,born_year) VALUES($1,$2,$3) RETURNING *',
      [data.name,data.country??null,data.born_year??null])).rows[0];
    const book = (await client.query('INSERT INTO books(title,author_id,year,price) VALUES($1,$2,$3,$4) RETURNING *',
      [data.title,author.id,data.year??null,data.price])).rows[0];
    await client.query('COMMIT');
    return {author,book:{...book,price:Number(book.price)}};
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally { client.release(); }
}

const S={getAll,createWithBook};
const C={
list:async (req,res)=>{ res.json(await S.getAll()); },
createWithBook:async (req,res)=>{ res.status(201).json(await S.createWithBook(req.validated.body)); }
};
router.get('/',wrap(C.list));
router.post('/with-book',checkApiKey,validate(withBookSchema),wrap(C.createWithBook));
module.exports=router;
