// Проверяем учебный ключ в заголовке запроса.
const HttpError = require('../errors/HttpError');
module.exports = (req, res, next) => {
  if (req.get('x-api-key') !== 'books-2024') {
    return next(new HttpError(401, 'Нужен правильный ключ x-api-key'));
  }
  next();
};
