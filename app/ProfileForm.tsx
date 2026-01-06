'use client'

import { useState } from 'react'

export default function ProfileForm({
  name,
  age,
  status,
  action,
}: {
  name: string
  age: number
  status: string
  action: (formData: FormData) => void
}) {
  const [formName, setFormName] = useState(name)
  const [formAge, setFormAge] = useState(age)
  const [formStatus, setFormStatus] = useState(status)

  return (
    <form action={action}>
      <h3>Редактировать профиль</h3>

      <input
        name="name"
        value={formName}
        onChange={(e) => setFormName(e.target.value)}
        placeholder="Имя"
      />
      <br /><br />

      <input
        name="age"
        type="number"
        value={formAge}
        onChange={(e) => setFormAge(Number(e.target.value))}
        placeholder="Возраст"
      />
      <br /><br />

      <input
        name="status"
        value={formStatus}
        onChange={(e) => setFormStatus(e.target.value)}
        placeholder="Статус"
      />
      <br /><br />

      <button type="submit">Сохранить</button>
    </form>
  )
}
