// Создаём две категории и десять товаров.
const categories = [
  { id: 1, name: 'Ноутбуки' },
  { id: 2, name: 'Смартфоны' }
];
const products = [
  { id: 1, name: 'Lenovo IdeaPad', price: 1800, categoryId: 1, inStock: true },
  { id: 2, name: 'ASUS VivoBook', price: 2100, categoryId: 1, inStock: true },
  { id: 3, name: 'Acer Aspire', price: 1650, categoryId: 1, inStock: false },
  { id: 4, name: 'HP Pavilion', price: 2400, categoryId: 1, inStock: true },
  { id: 5, name: 'Dell Inspiron', price: 2700, categoryId: 1, inStock: false },
  { id: 6, name: 'Samsung Galaxy A55', price: 1250, categoryId: 2, inStock: true },
  { id: 7, name: 'Xiaomi Redmi Note', price: 780, categoryId: 2, inStock: true },
  { id: 8, name: 'Apple iPhone 15', price: 3200, categoryId: 2, inStock: true },
  { id: 9, name: 'Google Pixel 8', price: 2300, categoryId: 2, inStock: false },
  { id: 10, name: 'Samsung Galaxy S24', price: 2900, categoryId: 2, inStock: true }
];

// Храним счётчики отдельно от количества объектов.
const counters = { product: 11, category: 3 };
module.exports = { categories, products, counters };
