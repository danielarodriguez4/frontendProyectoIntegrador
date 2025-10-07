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
    //Reemplazar por el endpoint correspondiente
    console.log('Form submitted:', form)
  }

  return (
    <div style={{ position: 'relative' }}>
      <div className="small-nav">Formulario</div>
      <div className="center-card">
        <div className="top-row">
          <h1 className="page-title">Formulario</h1>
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
              <input placeholder="Enter your first name" name="firstName" value={form.firstName} onChange={handleChange} />
            </label>
            <label>
              Apellido
              <input placeholder="Enter your last name" name="lastName" value={form.lastName} onChange={handleChange} />
            </label>
            <label>
              Correo
              <input placeholder="name@example.com" name="email" value={form.email} onChange={handleChange} />
            </label>
            <button type="submit" className="btn primary">Enviar</button>
            <button type="button" className="btn ghost" onClick={() => alert('Login con SSO')}>Iniciar sesión con Google</button>
          </form>
        ) : (
          <div>
            <h3>Gracias — datos guardados</h3>
            <pre>{JSON.stringify(form, null, 2)}</pre>
            <button className="btn" onClick={() => setSubmitted(false)}>Editar</button>
          </div>
        )}
      </div>
    </div>
  )
}
