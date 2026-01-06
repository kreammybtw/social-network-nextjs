import { db } from './index'
import { posts, users } from './schema'
import { desc, eq } from 'drizzle-orm'

// получить посты + логин автора
export async function getPosts() {
  return db
    .select({
      id: posts.id,
      content: posts.content,
      createdAt: posts.createdAt,
      login: users.login,
      userId: posts.userId,
    })
    .from(posts)
    .leftJoin(users, eq(posts.userId, users.id))
    .orderBy(desc(posts.createdAt))
}

// добавить пост
export async function addPost(content: string, userId: number) {
  await db.insert(posts).values({
    content,
    userId,
    createdAt: new Date(), // ✅ ТОЛЬКО ТАК
  })
}




// удалить пост (проверка владельца — выше, в page.tsx)
export async function deletePost(id: number) {
  await db.delete(posts).where(eq(posts.id, id))
}
