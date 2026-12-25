// Создаём дополнительный роутер авторов (E1).
const router = require('express').Router();
const HttpError = require('../errors/HttpError');
const authors = [
  { id: 1, name: 'Лев Толстой', country: 'Россия' },
  { id: 2, name: 'Фёдор Достоевский', country: 'Россия' },
  { id: 3, name: 'Антон Чехов', country: 'Россия' }
];
router.get('/', (req, res) => res.json(authors));
router.get('/:id', (req, res, next) => {
  const author = authors.find(a => a.id === Number(req.params.id));
  if (!author) return next(new HttpError(404, 'Автор не найден'));
  res.json(author);
});
module.exports = router;
