import React, { useState } from 'react'
import '../Styles/Login.css'

const VALID_USER = {
  username: 'admin@admin',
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
    <div className="login-container">
      <header>
        <div className="small-nav">UdeA</div>
      </header>

      <main className="login-content">
        <div className="center-card login-card">
          <h2 className="login-title">Welcome!</h2>

          <form onSubmit={handleSubmit} className="form" aria-label="Login form">
            <label>
              Email
              <input
                placeholder="Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="email"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {error && <div className="error">{error}</div>}

            <button type="submit" className="btn primary">Login</button>

            <button type="button" className="btn ghost" aria-label="Login with UdeA credentials">
              ⓖ Login with UdeA credentials
            </button>

            <div className="forgot-password">
              <a href="#">Forgot password?</a>
            </div>
          </form>
        </div>
      </main>

      <footer className="login-footer">
        <a href="#">Terms</a>
        <span>©2025 UdeA</span>
        <a href="#">Privacy</a>
      </footer>
    </div>
  )
}