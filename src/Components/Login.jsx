import React, { useState } from 'react'

//Credenciales base 
const VALID_USER = {
  username: 'admin',
  password: 'password123'
}

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (username === VALID_USER.username && password === VALID_USER.password) {
      onLogin({ username })
    } else {
      setError('Credenciales incorrectas')
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <div className="small-nav">Formulario</div>
      <div className="center-card">
        <h1 className="page-title">¡Bienvenido!</h1>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Usuario
            <input placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} />
          </label>
          <label>
            Contraseña
            <input placeholder="Enter your password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn primary">Login</button>
          <button type="button" className="btn ghost">Login with UdeA credentials</button>
        </form>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <a href="#" style={{ color: '#6b8878', fontSize: 13 }}>¿Olvidaste tu contraseña?</a>
        </div>
      </div>
    </div>
  )
}
