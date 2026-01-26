import { cookies } from 'next/headers'
import { db } from '@/db'
import { sessions, users } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { randomUUID } from 'crypto'

const COOKIE_NAME = 'session_id'

export async function setSession(userId: number) {
  const sessionId = randomUUID()

  await db.insert(sessions).values({
    id: sessionId,
    userId,
  })

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  })
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(COOKIE_NAME)?.value
  if (!sessionId) return null

  const session = await db
    .select()
    .from(sessions)
    .where(eq(sessions.id, sessionId))
    .then(res => res[0])

  if (!session) return null

  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, session.userId))
    .then(res => res[0])

  if (!user || user.id == null) return null

  return user
}

export async function logout() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(COOKIE_NAME)?.value

  if (sessionId) {
    await db.delete(sessions).where(eq(sessions.id, sessionId))
  }

  cookieStore.set(COOKIE_NAME, '', {
    path: '/',
    maxAge: 0,
  })
}
