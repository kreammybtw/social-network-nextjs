import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { getProfile, updateProfile } from '@/db/profile'
import { getPosts, addPost, deletePost } from '@/db/posts'
import { registerUser } from '@/db/users'
import { loginUser } from '@/db/auth'
import { getCurrentUser, setSession, logout } from '@/lib/session'

import ProfileForm from './ProfileForm'
import RegisterForm from './RegisterForm'
import LoginForm from './LoginForm'

export default async function Home({
  searchParams,
}: {
  searchParams?: { error?: string }
}) {
  const user = await getCurrentUser()
  const profile = await getProfile()
  const posts = await getPosts()

  // ===== AUTH =====

  async function register(formData: FormData) {
    'use server'

    const login = formData.get('login')
    const password = formData.get('password')

    if (typeof login !== 'string' || typeof password !== 'string') {
      return { error: 'Введите логин и пароль' }
    }

    const result = await registerUser(login, password)
    if (!result.ok) {
      return { error: result.error }
    }

    return { ok: true }
  }

  async function login(formData: FormData) {
    'use server'

    const loginValue = formData.get('login')
    const password = formData.get('password')

    if (typeof loginValue !== 'string' || typeof password !== 'string') {
      return { error: 'Введите логин и пароль' }
    }

    const result = await loginUser(loginValue, password)

    if (!result.ok || !result.user || result.user.id == null) {
      return { error: result.error ?? 'Ошибка входа' }
    }

    await setSession(result.user.id)
    redirect('/')
  }

  async function logoutAction() {
    'use server'
    await logout()
    redirect('/')
  }

  // ===== POSTS =====

  async function createPost(formData: FormData) {
    'use server'

    const currentUser = await getCurrentUser()
    if (!currentUser || currentUser.id == null) {
      redirect('/?error=Войдите в аккаунт')
    }

    const content = formData.get('content')?.toString()
    if (!content || content.trim() === '') return

    await addPost(content, currentUser.id)
    revalidatePath('/')
  }

  async function removePost(formData: FormData) {
    'use server'

    const currentUser = await getCurrentUser()
    if (!currentUser || currentUser.id == null) redirect('/')

    const id = Number(formData.get('id'))
    const post = posts.find(p => p.id === id)

    if (!post || post.userId !== currentUser.id) {
      redirect('/')
    }

    await deletePost(id)
    revalidatePath('/')
  }

  // ===== UI =====

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-6 grid grid-cols-[240px_1fr] gap-6">

        {/* SIDEBAR */}
        <aside className="bg-white rounded-xl p-4 h-fit">
          <h1 className="text-xl font-bold mb-4 text-gray-900">
            Социальная сеть
          </h1>

          {searchParams?.error && (
            <p className="text-red-500 text-sm mb-3">
              {searchParams.error}
            </p>
          )}

          {!user && (
            <div className="space-y-4">
              <RegisterForm action={register} />
              <LoginForm action={login} />
            </div>
          )}

          {user && (
            <div className="space-y-3">
              <p className="text-sm text-gray-700">
                Вы вошли как <b>{user.login}</b>
              </p>

              <form action={logoutAction}>
                <button className="w-full rounded-md bg-red-500 text-white py-2">
                  Выйти
                </button>
              </form>
            </div>
          )}
        </aside>

        {/* FEED */}
        <section className="space-y-6">

          {user && (
            <form
              action={createPost}
              className="bg-white rounded-xl p-4 flex gap-3"
            >
              <input
                name="content"
                placeholder="Что нового?"
                className="flex-1 text-gray-900 border rounded-md px-3 py-2"
              />
              <button className="bg-blue-600 text-white px-4 rounded-md">
                Опубликовать
              </button>
            </form>
          )}

          {posts.map(post => (
            <article
              key={String(post.id)}
              className="bg-white rounded-xl p-4 space-y-2 text-yellow-500"
            >
              <div className="flex justify-between items-center">
                <b>{post.login}</b>

                {user?.id === post.userId && (
                  <form action={removePost}>
                    <input
                      type="hidden"
                      name="id"
                      value={String(post.id)}
                    />
                    <button className="text-gray-400 hover:text-red-500">
                      ❌
                    </button>
                  </form>
                )}
              </div>

              <p className="text-gray-800">
                {post.content}
              </p>
            </article>
          ))}

        </section>
      </div>
    </main>
  )
}
