require('dotenv').config({quiet:true});
// B5. Генерируем INSERT с bcrypt-хэшем из локальных ADMIN_EMAIL/ADMIN_PASSWORD.
// По умолчанию выводим SQL для ручного выполнения; --insert нужен для локального теста.
const bcrypt=require('bcrypt');
const {registerSchema}=require('./schemas/auth');
(async()=>{
  const parsed=registerSchema.parse({email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD});
  const hash=await bcrypt.hash(parsed.password,10);
  const literal=s=>"'"+s.replaceAll("'","''")+"'";
  const sql="INSERT INTO users(email,password_hash,role) VALUES ("+literal(parsed.email)+","+literal(hash)+",'admin') ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash,role='admin';";
  if(process.argv.includes('--insert')){
    const pool=require('./db');
    try{await pool.query("INSERT INTO users(email,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash,role='admin'",[parsed.email,hash]);console.log('Учебный администратор создан');}
    finally{await pool.end();}
  }else console.log(sql);
})().catch(err=>{console.error('Проверьте ADMIN_EMAIL и ADMIN_PASSWORD:',err.message);process.exitCode=1;});
