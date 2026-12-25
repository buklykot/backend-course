// Печатаем результат каждого запроса после завершения ответа.
module.exports = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => console.log(req.method, req.originalUrl, res.statusCode, Date.now()-start, 'мс'));
  next();
};
