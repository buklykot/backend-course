// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {studentSchema,studentPatchSchema}=require('../schemas/student');
const C=require('../controllers/studentsController');
router.get('/',wrap(C.list));
router.get('/:id',wrap(C.one));
router.post('/',checkApiKey,validate(studentSchema),wrap(C.create));
router.put('/:id',checkApiKey,validate(studentSchema),wrap(C.update));
router.patch('/:id',checkApiKey,validate(studentPatchSchema),wrap(C.update));
router.delete('/:id',checkApiKey,wrap(C.remove));
module.exports=router;
