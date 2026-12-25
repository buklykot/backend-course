// Настраиваем список допустимых источников и разные лимиты запросов.
const cors=require('cors');
const {rateLimit}=require('express-rate-limit');
const allowedOrigins=(process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:3001').split(',').map(s=>s.trim()).filter(Boolean);
const corsMiddleware=cors({
  origin(origin,cb){cb(null,!origin||allowedOrigins.includes(origin));},
  allowedHeaders:['Content-Type','Authorization','x-api-key'],
  methods:['GET','POST','PUT','PATCH','DELETE','OPTIONS']
});
const limit=(max)=>rateLimit({windowMs:15*60*1000,limit:max,standardHeaders:'draft-7',legacyHeaders:false,
  message:{error:'Слишком много запросов. Попробуйте позже.'}});
module.exports={corsMiddleware,generalLimiter:limit(100),loginLimiter:limit(5),registerLimiter:limit(20)};
