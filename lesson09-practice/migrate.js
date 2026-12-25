require('dotenv').config({quiet:true});
// Выполняем ещё не применённые миграции по номерам и сохраняем историю.
const fs=require('node:fs/promises');
const path=require('node:path');
const pool=require('./db');
async function migrate(){
  const folder=path.join(__dirname,'migrations');
  const files=(await fs.readdir(folder)).filter(f=>/^\d{3}_.+\.sql$/.test(f)).sort();
  for(let i=0;i<files.length;i++){
    if(Number(files[i].slice(0,3))!==i+1) throw new Error('Пропуск или повтор номера миграции: ожидался '+String(i+1).padStart(3,'0')+', найден '+files[i]);
  }
  // --to 003 позволяет показать C6 перед добавлением следующих миграций.
  const at=process.argv.indexOf('--to');
  const limit=at<0?files.length:Number(process.argv[at+1]);
  if (!Number.isInteger(limit)||limit<1||limit>files.length) throw new Error('Некорректный предел миграций');
  const client=await pool.connect();
  try{
    await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP)');
    const applied=(await client.query('SELECT filename FROM schema_migrations')).rows.map(r=>r.filename);
    for(const f of applied) if(!files.includes(f)) throw new Error('Применённый файл отсутствует: '+f);
    for(const f of files.slice(0,limit)){
      if(applied.includes(f)){console.log('пропущено: '+f);continue;}
      await client.query('BEGIN');
      try{
        await client.query(await fs.readFile(path.join(folder,f),'utf8'));
        await client.query('INSERT INTO schema_migrations(filename) VALUES($1)',[f]);
        await client.query('COMMIT');
        console.log('применено: '+f);
      }catch(err){await client.query('ROLLBACK');throw err;}
    }
  }finally{client.release();}
}
migrate().catch(err=>{console.error('Ошибка миграции:',err.message);process.exitCode=1;}).finally(()=>pool.end());
