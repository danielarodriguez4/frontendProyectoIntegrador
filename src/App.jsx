import React, { useState } from 'react'
import Login from './Components/Login'
import FormPage from './Components/FormPage'

export default function App() {
  const [user, setUser] = useState(null)

  return (
    <div className="app-root">
      {!user ? (
        <Login onLogin={(u) => setUser(u)} />
      ) : (
        <FormPage user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  )
}
