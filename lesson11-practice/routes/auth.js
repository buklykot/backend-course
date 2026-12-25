// Подключаем регистрацию, вход и защищённый профиль.
const router=require('express').Router();
const C=require('../controllers/authController');
const validate=require('../middleware/validate');
const wrap=require('../middleware/asyncHandler');
const requireAuth=require('../middleware/requireAuth');
const {registerSchema,loginSchema}=require('../schemas/auth');
router.post('/register',validate(registerSchema),wrap(C.register));
router.post('/login',validate(loginSchema),wrap(C.login));
router.get('/me',requireAuth,wrap(C.me));
module.exports=router;
