import React, { useState } from 'react'

export default function FormPage({ user, onLogout }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    // For the base, we just log the data. User can replace with API call.
    console.log('Form submitted:', form)
  }

  return (
    <div className="center-card">
      <div className="top-row">
        <h2>Formulario</h2>
        <div>
          <strong>{user.username}</strong>
          <button className="btn" onClick={onLogout} style={{ marginLeft: '8px' }}>
            Cerrar sesión
          </button>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="form">
          <label>
            Nombre
            <input name="firstName" value={form.firstName} onChange={handleChange} />
          </label>
          <label>
            Apellido
            <input name="lastName" value={form.lastName} onChange={handleChange} />
          </label>
          <label>
            Correo
            <input name="email" value={form.email} onChange={handleChange} />
          </label>
          <button type="submit" className="btn primary">Enviar</button>
        </form>
      ) : (
        <div>
          <h3>Gracias — datos guardados</h3>
          <pre>{JSON.stringify(form, null, 2)}</pre>
          <button className="btn" onClick={() => setSubmitted(false)}>Editar</button>
        </div>
      )}
    </div>
  )
}
