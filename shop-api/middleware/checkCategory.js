// Проверяем новую категорию, только если categoryId присутствует.
const HttpError = require('../errors/HttpError');
const { categories } = require('../data/store');
module.exports = (req, res, next) => {
  const { categoryId } = req.validated.body;
  if (categoryId !== undefined && !categories.some(c => c.id === categoryId)) {
    return next(new HttpError(400, 'Категория не найдена'));
  }
  next();
};
