// Проверяем входные данные схемой Zod и сохраняем результат отдельно.
const HttpError = require('../errors/HttpError');
module.exports = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) return next(new HttpError(400, 'Ошибка валидации',
    result.error.issues.map(i => ({ field: i.path.join('.'), message: i.message }))));
  req.validated = req.validated || {};
  req.validated[source] = result.data;
  next();
};
