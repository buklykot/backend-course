require('dotenv').config({quiet:true});
const fs=require('node:fs');
const out=JSON.parse(fs.readFileSync('postman/Local.postman_environment.json','utf8'));
const vals={baseUrl:'http://127.0.0.1:'+(process.env.PORT||3000),adminEmail:process.env.ADMIN_EMAIL,adminPassword:process.env.ADMIN_PASSWORD,demoEmail:process.env.DEMO_EMAIL,demoPassword:process.env.DEMO_PASSWORD};
for(const key of ['adminEmail','adminPassword','demoEmail','demoPassword'])if(!vals[key]){console.error('Заполни .env: '+key);process.exit(1);}
for(const v of out.values)v.value=vals[v.key]||'';
fs.writeFileSync('postman/Local.private.postman_environment.json',JSON.stringify(out,null,2));
console.log('Создано приватное окружение Newman; не сдавайте этот файл.');
