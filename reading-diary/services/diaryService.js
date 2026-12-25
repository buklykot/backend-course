// Работа с PostgreSQL. Проверка принадлежности выполняется в SQL, а не только в контроллере.
const pool = require('../db');
const HttpError = require('../errors/HttpError');
const notFound=()=>new HttpError(404,'Запись не найдена');
function one(result){if(!result.rowCount)throw notFound();return result.rows[0];}
function scope(user,alias,values) {
  if(user.role==='admin')return 'TRUE';
  return alias+'.user_id=$'+values.push(user.id);
}
function pagination(query,total,rows){return {items:rows,page:query.page,limit:query.limit,total:Number(total),totalPages:Math.ceil(Number(total)/query.limit)};}
async function getLists(user,q){
  const values=[], where=scope(user,'l',values);
  const total=(await pool.query('SELECT count(*) AS total FROM reading_lists l WHERE '+where,values)).rows[0].total;
  const rows=(await pool.query('SELECT l.* FROM reading_lists l WHERE '+where+' ORDER BY l.id LIMIT $'+values.push(q.limit)+' OFFSET $'+values.push((q.page-1)*q.limit),values)).rows;
  return pagination(q,total,rows);
}
async function getList(user,id){
  const values=[id], where=scope(user,'l',values);
  return one(await pool.query('SELECT l.* FROM reading_lists l WHERE l.id=$1 AND '+where,values));
}
async function createList(user,data){
  return one(await pool.query('INSERT INTO reading_lists(user_id,name) VALUES($1,$2) RETURNING *',[user.id,data.name]));
}
async function updateList(user,id,data){
  const values=[id,data.name],where=scope(user,'l',values);
  return one(await pool.query('UPDATE reading_lists l SET name=$2 WHERE l.id=$1 AND '+where+' RETURNING l.*',values));
}
async function removeList(user,id){
  const values=[id],where=scope(user,'l',values);
  try { one(await pool.query('DELETE FROM reading_lists l WHERE l.id=$1 AND '+where+' RETURNING l.id',values)); }
  catch(e){if(['23503','23001'].includes(e.code))throw new HttpError(409,'Сначала удалите или перенесите записи подборки');throw e;}
}
async function getEntries(user,q){
  const values=[],conditions=[scope(user,'l',values)];
  if(q.status)conditions.push('e.status=$'+values.push(q.status));
  if(q.listId)conditions.push('e.list_id=$'+values.push(q.listId));
  if(q.search){const p='$'+values.push('%'+q.search+'%');conditions.push('(e.title ILIKE '+p+' OR e.author ILIKE '+p+')');}
  const join=' FROM reading_entries e JOIN reading_lists l ON l.id=e.list_id WHERE '+conditions.join(' AND ');
  const total=(await pool.query('SELECT count(*) AS total'+join,values)).rows[0].total;
  const rows=(await pool.query('SELECT e.*,l.name AS list_name'+join+' ORDER BY e.id LIMIT $'+values.push(q.limit)+' OFFSET $'+values.push((q.page-1)*q.limit),values)).rows;
  return pagination(q,total,rows);
}
async function getEntry(user,id){
  const values=[id],where=scope(user,'l',values);
  return one(await pool.query('SELECT e.*,l.name AS list_name FROM reading_entries e JOIN reading_lists l ON l.id=e.list_id WHERE e.id=$1 AND '+where,values));
}
async function createEntry(user,data){
  await getList(user,data.list_id);
  return one(await pool.query('INSERT INTO reading_entries(list_id,title,author,status,rating,notes) VALUES($1,$2,$3,$4,$5,$6) RETURNING *',
    [data.list_id,data.title,data.author,data.status??'planned',data.rating??null,data.notes??'']));
}
async function updateEntry(user,id,data){
  if(data.list_id!==undefined)await getList(user,data.list_id);
  const allowed=['list_id','title','author','status','rating','notes'];
  const values=[id],set=allowed.filter(key=>Object.hasOwn(data,key)).map(key=>key+'=$'+values.push(data[key]));
  const where=scope(user,'l',values);
  return one(await pool.query('UPDATE reading_entries e SET '+set.join(', ')+' FROM reading_lists l WHERE e.id=$1 AND l.id=e.list_id AND '+where+' RETURNING e.*',values));
}
async function removeEntry(user,id){
  const values=[id],where=scope(user,'l',values);
  one(await pool.query('DELETE FROM reading_entries e USING reading_lists l WHERE e.id=$1 AND l.id=e.list_id AND '+where+' RETURNING e.id',values));
}
async function getUsers(){return (await pool.query('SELECT id,email,role,created_at FROM users ORDER BY id')).rows;}
module.exports={getLists,getList,createList,updateList,removeList,getEntries,getEntry,createEntry,updateEntry,removeEntry,getUsers};
