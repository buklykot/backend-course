// Подключаем данные, схемы и обработчики.
const router = require('express').Router();
const { products, counters } = require('../data/store');
const HttpError = require('../errors/HttpError');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const checkCategory = require('../middleware/checkCategory');
const { productSchema, productPatchSchema, productListQuerySchema } = require('../schemas/product');

// Ищем товар до проверки данных для изменения.
function findProduct(req, res, next) {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return next(new HttpError(404, 'Товар не найден'));
  req.product = product;
  next();
}

// Фильтруем, сортируем копию, затем выделяем нужную страницу.
router.get('/', validate(productListQuerySchema, 'query'), (req, res) => {
  const { page, limit, q, categoryId, minPrice, maxPrice, sort, order, inStock } = req.validated.query;
  let result = [...products];
  if (q !== undefined) result = result.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  if (categoryId !== undefined) result = result.filter(p => p.categoryId === categoryId);
  if (minPrice !== undefined) result = result.filter(p => p.price >= minPrice);
  if (maxPrice !== undefined) result = result.filter(p => p.price <= maxPrice);
  if (inStock !== undefined) result = result.filter(p => p.inStock === (inStock === 'true'));
  if (sort) {
    const direction = order === 'desc' ? -1 : 1;
    result.sort((a, b) => direction * (sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name, 'ru')));
  }
  const total = result.length;
  const pages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  res.json({ data: result.slice(offset, offset + limit), meta: { page, limit, total, pages } });
});

// Получаем один товар.
router.get('/:id', findProduct, (req, res) => res.json(req.product));

// Проверяем ключ, схему, категорию и сохраняем новый товар.
router.post('/', checkApiKey, validate(productSchema), checkCategory, (req, res) => {
  const product = { id: counters.product++, ...req.validated.body };
  products.push(product);
  res.status(201).json(product);
});

// Полностью заменяем данные товара.
router.put('/:id', checkApiKey, findProduct, validate(productSchema), checkCategory, (req, res) => {
  Object.assign(req.product, req.validated.body);
  res.json(req.product);
});

// Меняем лишь переданные поля.
router.patch('/:id', checkApiKey, findProduct, validate(productPatchSchema), checkCategory, (req, res) => {
  Object.assign(req.product, req.validated.body);
  res.json(req.product);
});

// Удаляем товар.
router.delete('/:id', checkApiKey, findProduct, (req, res) => {
  products.splice(products.indexOf(req.product), 1);
  res.status(204).end();
});
module.exports = router;
