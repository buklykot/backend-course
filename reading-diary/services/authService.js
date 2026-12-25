// Храним только bcrypt-хэш пароля; токен подписываем секретом из .env.
const pool=require('../db');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const HttpError=require('../errors/HttpError');
const dummyHashPromise=bcrypt.hash('dummy-'+require('node:crypto').randomBytes(16).toString('hex'),10);
function getSecret(){
  if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32) throw new Error('JWT_SECRET должен содержать минимум 32 символа');
  return process.env.JWT_SECRET;
}
async function register({email,password}){
  if((await pool.query('SELECT id FROM users WHERE email=$1',[email])).rowCount) throw new HttpError(409,'Email уже занят');
  const hash=await bcrypt.hash(password,10);
  try{
    return (await pool.query("INSERT INTO users(email,password_hash,role) VALUES($1,$2,'user') RETURNING id,email,role,created_at",[email,hash])).rows[0];
  }catch(e){if(e.code==='23505')throw new HttpError(409,'Email уже занят');throw e;}
}
async function login({email,password}){
  const u=(await pool.query('SELECT id,email,password_hash,role FROM users WHERE email=$1',[email])).rows[0];
  const ok=await bcrypt.compare(password,u?u.password_hash:await dummyHashPromise);
  if(!u||!ok) throw new HttpError(401,'Неверный email или пароль');
  const token=jwt.sign({id:u.id,email:u.email,role:u.role},getSecret(),{algorithm:'HS256',expiresIn:process.env.JWT_EXPIRES_IN||'1h'});
  return {token,user:{id:u.id,email:u.email,role:u.role}};
}
async function me(id){
  const u=(await pool.query('SELECT id,email,role,created_at FROM users WHERE id=$1',[id])).rows[0];
  if(!u) throw new HttpError(401,'Пользователь не найден');
  return u;
}
module.exports={register,login,me,getSecret};
