import React, { useState } from 'react'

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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div className="small-nav">UdeA</div>
      
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div className="center-card" style={{ maxWidth: '440px' }}>
          <h2 style={{ textAlign: 'left', marginBottom: '24px', fontSize: '24px', fontWeight: '700' }}>
            ¡Bienvenido!
          </h2>
          
          <form onSubmit={handleSubmit} className="form">
            <label>
              Usuario
              <input 
                placeholder="Enter your username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
              />
            </label>
            
            <label>
              Contraseña
              <input 
                type="password" 
                placeholder="Enter your password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
              />
            </label>
            
            {error && <div className="error">{error}</div>}
            
            <button type="submit" className="btn primary">Login</button>
            
            <button type="button" className="btn ghost" style={{ marginTop: '12px' }}>
              Login with UdeA credentials
            </button>
            
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <a href="#" style={{ color: '#16a085', textDecoration: 'none', fontSize: '14px' }}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </form>
        </div>
      </div>
      
      <footer style={{ 
        padding: '24px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        fontSize: '14px',
        maxWidth: '100%',
        width: '100%'
      }}>
        <a href="#" style={{ color: '#16a085', textDecoration: 'none' }}>Terms</a>
        <span style={{ color: '#16a085' }}>©2025 UdeA</span>
        <a href="#" style={{ color: '#16a085', textDecoration: 'none' }}>Privacy</a>
      </footer>
    </div>
  )
}