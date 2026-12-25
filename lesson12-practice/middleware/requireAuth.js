// Проверяем Bearer-токен и извлекаем подтверждённые подписью данные.
const jwt=require('jsonwebtoken');
const HttpError=require('../errors/HttpError');
const {getSecret}=require('../services/authService');
module.exports=(req,res,next)=>{
  const match=/^Bearer ([^\s]+)$/i.exec(req.get('Authorization')||'');
  if(!match) return next(new HttpError(401,'Требуется Bearer-токен'));
  const secret=getSecret();
  try{
    const user=jwt.verify(match[1],secret,{algorithms:['HS256']});
    if(!Number.isInteger(user.id)||!['user','admin'].includes(user.role)) throw new Error('Некорректные данные токена');
    req.user=user;
  }catch(e){return next(new HttpError(401,'Недействительный или истёкший токен'));}
  next();
};
