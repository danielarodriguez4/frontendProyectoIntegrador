import React, { useState } from 'react'

export default function FormPage({ user, onLogout }) {
  const [form, setForm] = useState({
    consecutive: '',
    costCenter: '',
    pospre: '',
    january: '',
    february: '',
    march: '',
    april: '',
    may: '',
    june: '',
    july: '',
    august: '',
    september: '',
    october: '',
    november: '',
    december: ''
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const total = calculateTotal()
    if (Math.abs(total - 100) > 0.01) {
      alert('The sum of monthly percentages must equal 100%')
      return
    }
    setSubmitted(true)
    console.log('Form submitted:', form)
  }

  function calculateTotal() {
    const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
    return months.reduce((sum, month) => {
      const value = parseFloat(form[month]) || 0
      return sum + value
    }, 0)
  }

  const total = calculateTotal()

  return (
    <div style={{ position: 'relative' }}>
      <div className="small-nav">UdeA</div>
      <div className="center-card">
        <div className="top-row">
          <h1 className="page-title">Department Information</h1>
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
              Consecutive
              <input 
                placeholder="Enter consecutive number" 
                name="consecutive" 
                value={form.consecutive} 
                onChange={handleChange} 
              />
            </label>
            
            <label>
              Cost Center
              <input 
                placeholder="Enter cost center" 
                name="costCenter" 
                value={form.costCenter} 
                onChange={handleChange} 
              />
            </label>
            
            <label>
              POSPRE
              <input 
                placeholder="Enter POSPRE" 
                name="pospre" 
                value={form.pospre} 
                onChange={handleChange} 
              />
            </label>

            <h2>Monthly Percentage Distribution</h2>
            
            <div className="months-grid">
              <label>
                January
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="january" 
                  value={form.january} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                February
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="february" 
                  value={form.february} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                March
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="march" 
                  value={form.march} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                April
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="april" 
                  value={form.april} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                May
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="may" 
                  value={form.may} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                June
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="june" 
                  value={form.june} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                July
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="july" 
                  value={form.july} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                August
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="august" 
                  value={form.august} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                September
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="september" 
                  value={form.september} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                October
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="october" 
                  value={form.october} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                November
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="november" 
                  value={form.november} 
                  onChange={handleChange} 
                />
              </label>
              
              <label>
                December
                <input 
                  type="number" 
                  step="0.01" 
                  placeholder="%" 
                  name="december" 
                  value={form.december} 
                  onChange={handleChange} 
                />
              </label>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
              <strong>Total: {total.toFixed(2)}%</strong>
            </div>

            <p style={{ fontSize: '14px', color: '#16a085', marginTop: '8px', marginBottom: '0' }}>
              Note: The sum of monthly percentages must equal 100%
            </p>

            <button type="submit" className="btn primary">
              Submit
            </button>
          </form>
        ) : (
          <div>
            <h3>Gracias — datos guardados</h3>
            <pre>{JSON.stringify(form, null, 2)}</pre>
            <button className="btn" onClick={() => setSubmitted(false)}>Editar</button>
          </div>
        )}
      </div>
      
      <div style={{ textAlign: 'center', padding: '24px', fontSize: '14px', color: '#666' }}>
        <div style={{ marginBottom: '8px' }}>
          <span style={{ marginRight: '24px', color: '#16a085', cursor: 'pointer' }}>About</span>
          <span style={{ marginRight: '24px', color: '#16a085', cursor: 'pointer' }}>Contact</span>
          <span style={{ color: '#16a085', cursor: 'pointer' }}>Terms of Service</span>
        </div>
        <div>©2025 UdeA</div>
      </div>
    </div>
  )
}