require('dotenv').config({quiet:true});
// Выполняем демонстрационные INSERT в одной транзакции.
const fs=require('node:fs');
const pool=require('./db');
async function seed(){
  const c=await pool.connect();
  try{await c.query('BEGIN');await c.query(fs.readFileSync(require('node:path').join(__dirname,'seed.sql'),'utf8'));await c.query('COMMIT');console.log('Демонстрационные данные добавлены');}
  catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}
seed().catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>pool.end());
