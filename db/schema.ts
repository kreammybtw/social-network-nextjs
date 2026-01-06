import {
  sqliteTable,
  integer,
  text,
  primaryKey,
  uniqueIndex,
  foreignKey,
} from 'drizzle-orm/sqlite-core'

/* ===== users ===== */
export const users = sqliteTable(
  'users',
  {
    id: integer('id'),
    login: text('login'),
    passwordHash: text('password_hash'),
  },
  (t) => ({
    pk: primaryKey(t.id),
    loginUnique: uniqueIndex('users_login_unique').on(t.login),
  })
)

/* ===== posts ===== */
export const posts = sqliteTable(
  'posts',
  {
    id: integer('id'),
    content: text('content'),
    createdAt: integer('created_at', { mode: 'timestamp' }),
    userId: integer('user_id'),
  },
  (t) => ({
    pk: primaryKey(t.id),
    userFk: foreignKey({
      columns: [t.userId],
      foreignColumns: [users.id],
      onDelete: 'cascade',
    }),
  })
)

/* ===== profile ===== */
export const profile = sqliteTable(
  'profile',
  {
    id: integer('id'),
    name: text('name'),
    age: integer('age'),
    status: text('status'),
  },
  (t) => ({
    pk: primaryKey(t.id),
  })
)

/* ===== sessions ===== */
export const sessions = sqliteTable(
  'sessions',
  {
    id: text('id'),
    userId: integer('user_id'),
  },
  (t) => ({
    pk: primaryKey(t.id),
    userFk: foreignKey({
      columns: [t.userId],
      foreignColumns: [users.id],
      onDelete: 'cascade',
    }),
  })
)
