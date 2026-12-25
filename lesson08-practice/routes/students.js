// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {studentSchema,studentPatchSchema}=require('../schemas/student');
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
// Реализуем CRUD студентов с параметризованными запросами.
const columns=['name','email','group_name'];
async function getAll() { return (await pool.query('SELECT * FROM students ORDER BY id')).rows; }
async function getById(id) { return requireRow(await pool.query('SELECT * FROM students WHERE id=$1',[checkId(id)]),'Студент не найден'); }
async function create(data) {
  return (await pool.query('INSERT INTO students(name,email,group_name) VALUES($1,$2,$3) RETURNING *',[data.name,data.email,data.group_name])).rows[0];
}
async function update(id,data) {
  const fields=columns.filter(c=>Object.hasOwn(data,c));
  if (!fields.length) throw new HttpError(400,'Укажите хотя бы одно поле');
  const values=fields.map(c=>data[c]);
  const set=fields.map((c,i)=>c+'=$'+(i+1)).join(', ');
  return requireRow(await pool.query('UPDATE students SET '+set+' WHERE id=$'+(values.length+1)+' RETURNING *',[...values,checkId(id)]),'Студент не найден');
}
async function remove(id) { requireRow(await pool.query('DELETE FROM students WHERE id=$1 RETURNING id',[checkId(id)]),'Студент не найден'); }

const S={getAll,getById,create,update,remove};
const C={
list:async (req,res)=>{ res.json(await S.getAll()); },
one:async (req,res)=>{ res.json(await S.getById(req.params.id)); },
create:async (req,res)=>{ res.status(201).json(await S.create(req.validated.body)); },
update:async (req,res)=>{ res.json(await S.update(req.params.id,req.validated.body)); },
remove:async (req,res)=>{ await S.remove(req.params.id); res.status(204).end(); }
};
router.get('/',wrap(C.list));
router.get('/:id',wrap(C.one));
router.post('/',checkApiKey,validate(studentSchema),wrap(C.create));
router.put('/:id',checkApiKey,validate(studentSchema),wrap(C.update));
router.patch('/:id',checkApiKey,validate(studentPatchSchema),wrap(C.update));
router.delete('/:id',checkApiKey,wrap(C.remove));
module.exports=router;
