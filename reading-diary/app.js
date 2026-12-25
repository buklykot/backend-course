require('dotenv').config({quiet:true});
const express=require('express');
const helmet=require('helmet');
const morgan=require('morgan');
const pool=require('./db');
const HttpError=require('./errors/HttpError');
const {corsMiddleware,generalLimiter}=require('./middleware/security');
const errorHandler=require('./middleware/errorHandler');
const {getSecret}=require('./services/authService');
const app=express();
// Защитные заголовки, CORS и ограничения частоты.
app.use(helmet());
app.use(corsMiddleware);
app.use(morgan('tiny'));
app.use('/api',generalLimiter);
app.use(express.json({limit:'100kb'}));
// Проверка состояния без токена.
app.get('/health',(req,res)=>res.json({status:'ok'}));
if(process.env.ENABLE_TEST_CRASH==='true')app.get('/debug/crash',(req,res,next)=>next(new Error('Учебная ошибка')));
app.use('/api/auth',require('./routes/auth'));
app.use('/api',require('./routes/diary'));
app.use((req,res,next)=>next(new HttpError(404,'Маршрут не найден')));
app.use(errorHandler);
async function start(){
  getSecret();
  const result=await pool.query('SELECT NOW() AS server_time');
  console.log('PostgreSQL:',result.rows);
  const port=Number(process.env.PORT||3000);
  app.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
}
start().catch(async err=>{console.error('Ошибка запуска:',err.message); await pool.end(); process.exitCode=1;});
