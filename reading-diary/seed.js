require('dotenv').config({quiet:true});
const bcrypt=require('bcrypt'), pool=require('./db');
const {registerSchema}=require('./schemas/auth');
(async()=>{
  const parsed=registerSchema.parse({email:process.env.DEMO_EMAIL,password:process.env.DEMO_PASSWORD});
  const hash=await bcrypt.hash(parsed.password,10);
  const client=await pool.connect();
  try{
    await client.query('BEGIN');
    const u=(await client.query("INSERT INTO users(email,password_hash,role) VALUES($1,$2,'user') ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash WHERE users.role='user' RETURNING id",[parsed.email,hash])).rows[0];
    if(!u)throw new Error('DEMO_EMAIL должен отличаться от admin');
    for(const name of ['Классика','На будущее']){
      await client.query('INSERT INTO reading_lists(user_id,name) VALUES($1,$2) ON CONFLICT(user_id,name) DO NOTHING',[u.id,name]);
    }
    const rows=[['Классика','Идиот','Фёдор Достоевский','reading',null,'Читаю постепенно'],['Классика','Вишнёвый сад','Антон Чехов','finished',5,'Пьеса о переменах'],['На будущее','Мастер и Маргарита','Михаил Булгаков','planned',null,'']];
    for(const [name,title,author,status,rating,notes] of rows){
      await client.query('INSERT INTO reading_entries(list_id,title,author,status,rating,notes) SELECT id,$3,$4,$5,$6,$7 FROM reading_lists WHERE user_id=$1 AND name=$2 ON CONFLICT(list_id,title,author) DO NOTHING',[u.id,name,title,author,status,rating,notes]);
    }
    await client.query('COMMIT');console.log('Демонстрационные данные добавлены');
  }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
})().catch(err=>{console.error(err.message);process.exitCode=1;}).finally(()=>pool.end());
