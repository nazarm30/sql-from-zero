import type { TableInfo, TableName } from './types'

/**
 * What students see in the table popup. A test checks this against the real database,
 * so column names and row counts can't drift from the data.
 */
export const TABLES: Record<TableName, TableInfo> = {
  products: {
    name: 'products',
    about: { en: 'Every product we sell', uk: 'Усі товари, які ми продаємо' },
    rows: 30,
    columns: [
      {
        name: 'product_id',
        kind: 'integer',
        key: true,
        example: '12',
        about: { en: 'Unique number of the product', uk: 'Унікальний номер товару' },
      },
      {
        name: 'name',
        kind: 'text',
        example: 'Echeveria',
        about: { en: 'Product name', uk: 'Назва товару' },
      },
      {
        name: 'category',
        kind: 'text',
        example: 'Plants',
        about: {
          en: 'Plants, Pots, Care or Accessories',
          uk: 'Plants, Pots, Care або Accessories',
        },
      },
      {
        name: 'price',
        kind: 'decimal',
        example: '6.0',
        about: { en: 'Current price, in $', uk: 'Поточна ціна, у $' },
      },
      {
        name: 'cost',
        kind: 'decimal',
        example: '2.0',
        about: {
          en: 'What we pay the supplier, in $',
          uk: 'Скільки ми платимо постачальнику, у $',
        },
      },
      {
        name: 'stock',
        kind: 'integer',
        example: '120',
        about: { en: 'Units in the warehouse', uk: 'Скільки одиниць на складі' },
      },
      {
        name: 'light',
        kind: 'text',
        nullable: true,
        example: 'Bright',
        about: {
          en: 'Low, Medium or Bright; empty for anything that isn’t a plant',
          uk: 'Low, Medium або Bright; порожньо для всього, що не є рослиною',
        },
      },
      {
        name: 'pet_safe',
        kind: 'integer',
        nullable: true,
        example: '1',
        about: {
          en: '1 = safe for cats and dogs, 0 = not; empty for anything that isn’t a plant',
          uk: '1 = безпечна для котів і собак, 0 = ні; порожньо для всього, що не є рослиною',
        },
      },
    ],
  },

  customers: {
    name: 'customers',
    about: { en: 'Everyone who registered online', uk: 'Усі, хто зареєструвався онлайн' },
    rows: 80,
    columns: [
      {
        name: 'customer_id',
        kind: 'integer',
        key: true,
        example: '41',
        about: { en: 'Unique number of the customer', uk: 'Унікальний номер клієнта' },
      },
      {
        name: 'first_name',
        kind: 'text',
        example: 'Daniel',
        about: { en: 'First name', uk: 'Ім’я' },
      },
      {
        name: 'last_name',
        kind: 'text',
        example: 'Kim',
        about: { en: 'Last name', uk: 'Прізвище' },
      },
      {
        name: 'email',
        kind: 'text',
        example: 'dan.kim@gmail.com',
        about: { en: 'Email address', uk: 'Електронна пошта' },
      },
      {
        name: 'city',
        kind: 'text',
        nullable: true,
        example: 'Seattle',
        about: { en: 'City, if they gave one', uk: 'Місто, якщо клієнт його вказав' },
      },
      {
        name: 'country',
        kind: 'text',
        example: 'USA',
        about: { en: 'USA or Canada', uk: 'USA або Canada' },
      },
      {
        name: 'signup_date',
        kind: 'date',
        example: '2026-02-19',
        about: { en: 'When they registered, YYYY-MM-DD', uk: 'Дата реєстрації, РРРР-ММ-ДД' },
      },
      {
        name: 'source',
        kind: 'text',
        nullable: true,
        example: 'Friend',
        about: {
          en: 'How they found us: Instagram, Google, Friend or Market',
          uk: 'Як нас знайшли: Instagram, Google, Friend або Market',
        },
      },
    ],
  },

  orders: {
    name: 'orders',
    about: {
      en: 'Every online order, January to June 2026',
      uk: 'Усі онлайн-замовлення, січень–червень 2026',
    },
    rows: 240,
    columns: [
      {
        name: 'order_id',
        kind: 'integer',
        key: true,
        example: '1001',
        about: {
          en: 'Unique number of the order, from 1001',
          uk: 'Унікальний номер замовлення, від 1001',
        },
      },
      {
        name: 'customer_id',
        kind: 'integer',
        example: '1',
        about: {
          en: 'Who placed it (customers.customer_id)',
          uk: 'Хто замовив (customers.customer_id)',
        },
      },
      {
        name: 'order_date',
        kind: 'date',
        example: '2026-01-03',
        about: { en: 'When it was placed, YYYY-MM-DD', uk: 'Дата замовлення, РРРР-ММ-ДД' },
      },
      {
        name: 'status',
        kind: 'text',
        example: 'Delivered',
        about: {
          en: 'Delivered, Shipped, Returned or Cancelled',
          uk: 'Delivered, Shipped, Returned або Cancelled',
        },
      },
      {
        name: 'promo_code',
        kind: 'text',
        nullable: true,
        example: 'SPRING20',
        about: { en: 'WELCOME10, SPRING20 or empty', uk: 'WELCOME10, SPRING20 або порожньо' },
      },
      {
        name: 'shipping_cost',
        kind: 'decimal',
        example: '6.95',
        about: {
          en: 'Delivery charge in $; free from $50',
          uk: 'Вартість доставки в $; безкоштовно від $50',
        },
      },
      {
        name: 'rating',
        kind: 'integer',
        nullable: true,
        example: '5',
        about: {
          en: 'Delivery rating from 1 to 5, if the customer gave one',
          uk: 'Оцінка доставки від 1 до 5, якщо клієнт її поставив',
        },
      },
    ],
  },

  order_items: {
    name: 'order_items',
    about: { en: 'Every product line inside an order', uk: 'Кожен рядок товару в замовленні' },
    rows: 490,
    columns: [
      {
        name: 'item_id',
        kind: 'integer',
        key: true,
        example: '1',
        about: { en: 'Unique number of the line', uk: 'Унікальний номер рядка' },
      },
      {
        name: 'order_id',
        kind: 'integer',
        example: '1001',
        about: {
          en: 'Which order it belongs to (orders.order_id)',
          uk: 'До якого замовлення належить (orders.order_id)',
        },
      },
      {
        name: 'product_id',
        kind: 'integer',
        example: '1',
        about: {
          en: 'Which product (products.product_id)',
          uk: 'Який товар (products.product_id)',
        },
      },
      {
        name: 'quantity',
        kind: 'integer',
        example: '2',
        about: { en: 'How many units', uk: 'Скільки одиниць' },
      },
      {
        name: 'unit_price',
        kind: 'decimal',
        example: '32.0',
        about: {
          en: 'Price actually paid per unit, after any discount, in $',
          uk: 'Фактична ціна за одиницю після знижки, у $',
        },
      },
    ],
  },

  gift_wraps: {
    name: 'gift_wraps',
    about: { en: 'Gift-wrap options', uk: 'Варіанти подарункового пакування' },
    rows: 3,
    columns: [
      {
        name: 'wrap_id',
        kind: 'integer',
        key: true,
        example: '1',
        about: { en: 'Unique number of the option', uk: 'Унікальний номер варіанта' },
      },
      {
        name: 'name',
        kind: 'text',
        example: 'Kraft paper',
        about: { en: 'Name of the wrap', uk: 'Назва пакування' },
      },
      {
        name: 'price',
        kind: 'decimal',
        example: '2.5',
        about: { en: 'Price in $', uk: 'Ціна в $' },
      },
    ],
  },

  market_sales: {
    name: 'market_sales',
    about: { en: 'Sales at the Saturday market stall', uk: 'Продажі на суботньому ринку' },
    rows: 120,
    columns: [
      {
        name: 'sale_id',
        kind: 'integer',
        key: true,
        example: '1',
        about: { en: 'Unique number of the sale', uk: 'Унікальний номер продажу' },
      },
      {
        name: 'sale_date',
        kind: 'date',
        example: '2026-01-03',
        about: { en: 'Market day, YYYY-MM-DD', uk: 'День ринку, РРРР-ММ-ДД' },
      },
      {
        name: 'product_id',
        kind: 'integer',
        example: '12',
        about: {
          en: 'Which product (products.product_id)',
          uk: 'Який товар (products.product_id)',
        },
      },
      {
        name: 'quantity',
        kind: 'integer',
        example: '2',
        about: { en: 'How many units', uk: 'Скільки одиниць' },
      },
      {
        name: 'unit_price',
        kind: 'decimal',
        example: '6.0',
        about: { en: 'Price per unit, in $', uk: 'Ціна за одиницю, у $' },
      },
    ],
  },

  newsletter_subscribers: {
    name: 'newsletter_subscribers',
    about: { en: 'Everyone on the newsletter list', uk: 'Усі підписники розсилки' },
    rows: 60,
    columns: [
      {
        name: 'email',
        kind: 'text',
        key: true,
        example: 'emma.wilson@gmail.com',
        about: { en: 'Email address', uk: 'Електронна пошта' },
      },
      {
        name: 'subscribed_date',
        kind: 'date',
        example: '2025-04-01',
        about: { en: 'When they subscribed, YYYY-MM-DD', uk: 'Дата підписки, РРРР-ММ-ДД' },
      },
    ],
  },
}
