// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {withBookSchema}=require('../schemas/author');
const C=require('../controllers/authorsController');
router.get('/',wrap(C.list));
router.post('/with-book',checkApiKey,validate(withBookSchema),wrap(C.createWithBook));
module.exports=router;
