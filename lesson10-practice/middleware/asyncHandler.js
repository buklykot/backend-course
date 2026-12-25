// Передаём отклонённые промисы в централизованный обработчик Express 4.
module.exports = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
