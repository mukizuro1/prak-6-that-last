// db/schema.ts
import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';

export const products = sqliteTable('products', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  price: integer('price').notNull(),
  weight: integer('weight').default(350),
  imageUrl: text('image_url').notNull(),
  category: text('category').notNull(),
  isNew: integer('is_new', { mode: 'boolean' }).default(false),
  isPromotion: integer('is_promotion', { mode: 'boolean' }).default(false),
});

export const categories = sqliteTable('categories', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
});