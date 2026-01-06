'use client'

import { useState } from 'react'

export default function LoginForm({ action }: { action: any }) {
  const [error, setError] = useState<string | null>(null)

  return (
    <form
      action={async (formData) => {
        const res = await action(formData)
        if (res?.error) {
          setError(res.error)
        }
      }}
    >
      <h3 className="text-l font-bold mb-4 text-gray-800">Вход</h3>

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

      <button className="text-l font-bold mb-4 text-gray-500" type="submit">Войти</button>

      {error && (
        <p style={{ color: 'red', marginTop: 8 }}>
          {error}
        </p>
      )}
    </form>
  )
}
  
