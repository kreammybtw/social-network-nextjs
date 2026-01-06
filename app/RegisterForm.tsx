'use client'

export default function RegisterForm({
  action,
}: {
  action: (formData: FormData) => void
}) {
  return (
    <form action={action}>
      <h2 className="text-l font-bold mb-4 text-gray-800">Регистрация</h2>

      <input
        name="login"
        placeholder="Логин"
        className="w-full rounded-md px-3 py-2 text-sm text-gray-900"
      />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Пароль"
        className="w-full rounded-md px-3 py-2 text-sm text-gray-900"
      />
      <br /><br />

      <button className="text-l font-bold mb-4 text-gray-500" type="submit">Зарегистрироваться</button>
    </form>
  )
}
