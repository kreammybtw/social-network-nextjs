import { db } from './index'
import { users } from './schema'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

export async function registerUser(login: string, password: string) {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.login, login))
    .then(res => res[0])

  if (existing) {
    return {
      ok: false,
      error: 'Пользователь с таким логином уже существует',
    }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({
    login,
    passwordHash,
  })

  return { ok: true }
}
