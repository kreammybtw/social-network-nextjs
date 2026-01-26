import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

/* ===== users ===== */
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  login: text('login').notNull(),
  passwordHash: text('password_hash').notNull(),
})

/* ===== posts ===== */
export const posts = sqliteTable('posts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  content: text('content').notNull(),
  createdAt: integer('created_at').notNull(),
  userId: integer('user_id').notNull(),
})

/* ===== profile ===== */
export const profile = sqliteTable('profile', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  status: text('status').notNull(),
})

/* ===== sessions ===== */
export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: integer('user_id').notNull(),
})
