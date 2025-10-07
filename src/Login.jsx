import React, { useState } from 'react'

// Hardcoded credentials for the base implementation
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
    <div className="center-card">
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Usuario
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="btn primary">Entrar</button>
      </form>
      <div className="hint">Usuario: <code>admin</code> / Pass: <code>password123</code></div>
    </div>
  )
}
