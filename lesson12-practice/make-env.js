require('dotenv').config({quiet:true});
// Заполняем локальную копию окружения из .env; пароль и ключ не публикуются.
const fs=require('node:fs');
const out=JSON.parse(fs.readFileSync('Local.postman_environment.json','utf8'));
const vals={baseUrl:'http://localhost:'+(process.env.PORT||3000),apiKey:process.env.API_KEY,adminEmail:process.env.ADMIN_EMAIL,adminPassword:process.env.ADMIN_PASSWORD,token:''};
for(const key of ['apiKey','adminEmail','adminPassword'])if(!vals[key]){console.error('Не заполнено в .env: '+key);process.exit(1);}
for(const v of out.values)v.value=vals[v.key]||'';
fs.writeFileSync('Local.private.postman_environment.json',JSON.stringify(out,null,2));
console.log('Создано локальное окружение для Newman. Не отправляйте его преподавателю.');
