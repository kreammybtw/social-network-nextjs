import { db } from './index'
import { users } from './schema'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

export async function loginUser(login: string, password: string) {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.login, login))
    .then(res => res[0])

  if (!user || !user.passwordHash) {
    return {
      ok: false,
      error: 'Такого аккаунта не существует',
    }
  }

  if (!password) {
    return {
      ok: false,
      error: 'Неверный пароль',
    }
  }

  const isValid = await bcrypt.compare(password, user.passwordHash)

  if (!isValid) {
    return {
      ok: false,
      error: 'Неверный пароль',
    }
  }

  return {
    ok: true,
    user,
  }
}
