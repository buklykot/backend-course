// Проверяем учебный ключ, не записывая его в исходный код.
const HttpError = require('../errors/HttpError');
module.exports = (req, res, next) => {
  if (!process.env.API_KEY || req.get('x-api-key') !== process.env.API_KEY)
    return next(new HttpError(401, 'Нужен правильный ключ x-api-key'));
  next();
};
