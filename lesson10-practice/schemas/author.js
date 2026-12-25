// Для транзакции разрешаем отрицательную цену специально для проверки CHECK в базе.
const { z } = require('zod');
const withBookSchema = z.object({
  name: z.string().trim().min(1).max(100), country: z.string().max(50).nullable().optional(),
  born_year: z.number().int().min(1000).max(2100).nullable().optional(),
  title: z.string().trim().min(1).max(200),
  year: z.number().int().min(1000).max(2100).nullable().optional(),
  price: z.number().finite().min(-999999.99).max(999999.99)
}).strict();
module.exports = { withBookSchema };
