// Разрешаем доступ только перечисленным ролям.
const HttpError=require('../errors/HttpError');
module.exports=(...roles)=>(req,res,next)=>{
  if(!req.user) return next(new HttpError(401,'Требуется авторизация'));
  if(!roles.includes(req.user.role)) return next(new HttpError(403,'Недостаточно прав'));
  next();
};
