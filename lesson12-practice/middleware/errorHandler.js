// Преобразуем ошибки в единый формат JSON.
const HttpError = require('../errors/HttpError');
module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некорректный JSON' });
  if (err instanceof HttpError) {
    const body = { error: err.message };
    if (err.details) body.details = err.details;
    return res.status(err.status).json(body);
  }
  if (err.code === '23503') return res.status(400).json({ error: 'Связанная запись не найдена или используется' });
  if (err.code === '23514' || err.code === '22003') return res.status(400).json({ error: 'Нарушено ограничение базы данных' });
  if (err.code === '23505') return res.status(409).json({ error: 'Запись уже существует' });
  console.error(err);
  const body={error:'Внутренняя ошибка сервера'};
  if(process.env.NODE_ENV==='development'){body.details=err.message;body.stack=err.stack;}
  res.status(500).json(body);
};
