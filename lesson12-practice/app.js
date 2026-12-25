require('dotenv').config({quiet:true});
// Подключаем Express, PostgreSQL и общие обработчики.
const express = require('express');
const app = express();
const pool = require('./db');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const HttpError = require('./errors/HttpError');

// Безопасные заголовки, разрешённые браузерные источники и лимиты.
const { corsMiddleware, generalLimiter } = require('./middleware/security');
const helmet = require('helmet');
const morgan = require('morgan');
app.use(helmet());
app.use(corsMiddleware);
app.use(morgan('tiny'));
app.use(['/api','/books','/students','/authors','/reading-entries','/auth'],generalLimiter);
app.get('/health',(req,res)=>res.json({status:'ok'}));
// Только для локальной учебной проверки; по умолчанию выключено.
if (process.env.ENABLE_TEST_CRASH === 'true') {
  app.get('/debug/crash', (req,res,next)=>next(new Error('Учебная ошибка')));
}
app.use(express.json({limit:'100kb'}));
const booksRouter=require('./routes/books');
app.use('/api/books', booksRouter);
app.use('/books', booksRouter);
const studentsRouter=require('./routes/students');
app.use('/api/students', studentsRouter);
app.use('/students', studentsRouter);
const entriesRouter=require('./routes/entries');
app.use('/api/reading-entries', entriesRouter);
app.use('/reading-entries', entriesRouter);
const authorsRouter=require('./routes/authors');
app.use('/api/authors', authorsRouter);
app.use('/authors', authorsRouter);
const authRouter=require('./routes/auth');
app.use('/api/auth',authRouter);
app.use('/auth',authRouter);

// Обрабатываем неизвестные маршруты и ошибки последними.
app.use((req,res,next)=>next(new HttpError(404,'Маршрут не найден')));
app.use(errorHandler);
// Проверяем соединение с базой перед запуском HTTP-сервера.
async function start() {
  const result=await pool.query('SELECT NOW() AS server_time');
  console.log('PostgreSQL:',result.rows);
  const port=Number(process.env.PORT || 3000);
  app.listen(port,()=>console.log('http://localhost:'+port));
}
start().catch(async err=>{ console.error('Ошибка запуска:',err.message); await pool.end(); process.exitCode=1; });
