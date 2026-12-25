// Проверяем подпись JWT, затем берём актуальную роль из БД.
const jwt = require('jsonwebtoken');
const {getSecret,me} = require('../services/authService');
const HttpError = require('../errors/HttpError');
module.exports = async (req,res,next) => {
  const match = /^Bearer ([^\s]+)$/i.exec(req.get('Authorization') || '');
  if (!match) return next(new HttpError(401,'Требуется Bearer-токен'));
  let payload;
  try {
    payload = jwt.verify(match[1],getSecret(),{algorithms:['HS256']});
    if (!Number.isInteger(payload.id)) throw new Error('Invalid JWT');
  } catch { return next(new HttpError(401,'Недействительный или истёкший токен')); }
  try { req.user = await me(payload.id); next(); }
  catch (err) { next(err); }
};
