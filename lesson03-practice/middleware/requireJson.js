// Проверяем, что клиент выбрал формат JSON (E2).
const HttpError = require('../errors/HttpError');
module.exports = (req, res, next) => {
  const type = req.headers['content-type'] || '';
  if (!type.toLowerCase().includes('application/json')) {
    return next(new HttpError(415, 'Нужен Content-Type: application/json'));
  }
  next();
};
