import { db } from './index'
import { profile } from './schema'
import { eq, desc } from 'drizzle-orm'

// получить профиль (всегда последний)
export async function getProfile() {
  const result = await db
    .select()
    .from(profile)
    .orderBy(desc(profile.id))
    .limit(1)

  // если профиля нет — создаём дефолтный
  if (result.length === 0) {
    await db.insert(profile).values({
      name: 'Без имени',
      age: 0,
      status: 'Без статуса',
    })

    return {
      name: 'Без имени',
      age: 0,
      status: 'Без статуса',
    }
  }

  return result[0]
}

// обновить профиль (обновляем именно последний)
export async function updateProfile(data: {
  name: string
  age: number
  status: string
}) {
  const last = await db
    .select()
    .from(profile)
    .orderBy(desc(profile.id))
    .limit(1)

  if (!last[0] || last[0].id == null) return

  await db
    .update(profile)
    .set(data)
    .where(eq(profile.id, last[0].id))
}
