// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {bookSchema,patchSchema,listSchema,searchSchema}=require('../schemas/book');
const requireAuth=require('../middleware/requireAuth');
const requireRole=require('../middleware/requireRole');
const C=require('../controllers/booksController');
router.get('/',validate(listSchema, 'query'),wrap(C.list));
router.get('/search',validate(searchSchema, 'query'),wrap(C.search));
router.get('/:id',wrap(C.one));
router.post('/',checkApiKey,validate(bookSchema),wrap(C.create));
router.put('/:id',checkApiKey,validate(bookSchema),wrap(C.update));
router.patch('/:id',checkApiKey,validate(patchSchema),wrap(C.update));
router.delete('/:id',requireAuth,requireRole("admin"),wrap(C.remove));
module.exports=router;
