// Описываем адреса, валидацию и обработчики запросов.
const router = require('express').Router();
const wrap = require('../middleware/asyncHandler');
const validate = require('../middleware/validate');
const checkApiKey = require('../middleware/checkApiKey');
const {entrySchema,entryPatchSchema}=require('../schemas/entry');
const requireAuth=require('../middleware/requireAuth');
const requireRole=require('../middleware/requireRole');
const C=require('../controllers/entriesController');
router.get('/lists',wrap(C.lists));
router.get('/',wrap(C.list));
router.get('/:id',wrap(C.one));
router.post('/',requireAuth,requireRole("user","admin"),validate(entrySchema),wrap(C.create));
router.put('/:id',requireAuth,requireRole("user","admin"),validate(entrySchema),wrap(C.update));
router.patch('/:id',requireAuth,requireRole("user","admin"),validate(entryPatchSchema),wrap(C.update));
router.delete('/:id',requireAuth,requireRole("admin"),wrap(C.remove));
module.exports=router;
