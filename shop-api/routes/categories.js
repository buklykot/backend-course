// Создаём роутер категорий и общий поиск категории.
const router = require('express').Router();
const { categories, products } = require('../data/store');
const HttpError = require('../errors/HttpError');
function findCategory(req, res, next) {
  const category = categories.find(c => c.id === Number(req.params.id));
  if (!category) return next(new HttpError(404, 'Категория не найдена'));
  req.category = category;
  next();
}

// Возвращаем список категорий, категорию и её вложенные товары.
router.get('/', (req, res) => res.json(categories));
router.get('/:id', findCategory, (req, res) => res.json(req.category));
router.get('/:id/products', findCategory, (req, res) => {
  res.json(products.filter(p => p.categoryId === req.category.id));
});
module.exports = router;
