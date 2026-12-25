// Проверяем email и пароль; не позволяем передавать роль при регистрации.
const {z}=require('zod');
const email=z.string().trim().email().max(254).transform(v=>v.toLowerCase());
const password=z.string().min(6,'Минимум 6 символов').refine(v=>Buffer.byteLength(v,'utf8')<=72,'Максимум 72 байта');
const registerSchema=z.object({email,password}).strict();
const loginSchema=z.object({email,password:z.string().min(1).refine(v=>Buffer.byteLength(v,'utf8')<=72,'Максимум 72 байта')}).strict();
module.exports={registerSchema,loginSchema};
