require('dotenv').config({quiet:true});
// Проверяем ошибку сервиса напрямую, без HTTP.
const service=require('./booksService');
const pool=require('../db');
(async()=>{
  try{await service.getById(2147483647);throw new Error('Ожидалась ошибка 404');}
  catch(e){if(e.status===404){console.log('OK: сервис выбросил 404:',e.message);}else{console.error(e);process.exitCode=1;}}
  finally{await pool.end();}
})();
