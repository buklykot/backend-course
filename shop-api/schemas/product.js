// Описываем схемы тела запроса с сообщениями на русском (Zod 3).
const { z } = require('zod');
const numberOptions = {
  required_error: 'Обязательное числовое поле',
  invalid_type_error: 'Значение должно быть числом'
};
const stringOptions = {
  required_error: 'Обязательная строка',
  invalid_type_error: 'Значение должно быть строкой'
};
const stockOptions = { invalid_type_error: 'Значение должно быть true или false' };
const productSchema = z.object({
  name: z.string(stringOptions).trim().min(2, 'Минимум 2 символа').max(100, 'Максимум 100 символов'),
  price: z.number(numberOptions).finite('Число должно быть конечным').positive('Цена должна быть больше 0'),
  categoryId: z.number(numberOptions).int('ID категории должен быть целым числом'),
  inStock: z.boolean(stockOptions).default(true)
}, { invalid_type_error: 'Тело запроса должно быть объектом', required_error: 'Нужно тело запроса' });

// В PATCH поля необязательны; отсутствующее inStock не меняет товар.
const productPatchSchema = productSchema.partial();

// Проверяем query-параметры; преобразуем строки в числа явно.
const queryNumber = z.string(stringOptions).trim().min(1, 'Нужно число')
  .transform(Number).pipe(z.number(numberOptions).finite('Нужно конечное число'));
const queryInt = queryNumber.pipe(z.number(numberOptions).int('Нужно целое число'));
const enumError = { errorMap: () => ({ message: 'Недопустимое значение' }) };
const productListQuerySchema = z.object({
  page: queryInt.pipe(z.number().min(1, 'Страница должна быть не меньше 1')).default('1'),
  limit: queryInt.pipe(z.number().min(1, 'Лимит должен быть не меньше 1').max(50, 'Лимит не больше 50')).default('10'),
  q: z.string(stringOptions).optional(),
  categoryId: queryInt.optional(),
  minPrice: queryNumber.optional(),
  maxPrice: queryNumber.optional(),
  sort: z.enum(['name', 'price'], enumError).optional(),
  order: z.enum(['asc', 'desc'], enumError).default('asc'),
  inStock: z.enum(['true', 'false'], enumError).optional()
}).refine(q => q.minPrice === undefined || q.maxPrice === undefined || q.minPrice <= q.maxPrice,
  { path: ['maxPrice'], message: 'Максимальная цена не может быть меньше минимальной' });

module.exports = { productSchema, productPatchSchema, productListQuerySchema };
