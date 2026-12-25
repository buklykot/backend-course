// Создаём универсальную проверку body или query по схеме Zod.
const HttpError = require('../errors/HttpError');
module.exports = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const details = result.error.issues.map(issue => ({
      field: issue.path.join('.'), message: issue.message
    }));
    return next(new HttpError(400, 'Ошибка валидации', details));
  }
  req.validated = req.validated || {};
  req.validated[source] = result.data;
  next();
};
