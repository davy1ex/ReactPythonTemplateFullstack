import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchHello = async () => {
    setLoading(true)
    setError(null)
    try {
      console.log('Fetching from /api/hello...')
      const response = await fetch('/api/hello?name=React')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      console.log('Response:', data)
      setMessage(data.message)
    } catch (err) {
      setError('Failed to fetch from backend: ' + err.message)
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Fetch health check on mount
    console.log('Checking backend health...')
    fetch('/api/health')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then(data => {
        console.log('✅ Backend status:', data)
      })
      .catch(err => {
        console.error('❌ Backend not available:', err)
        setError('Backend not available: ' + err.message)
      })
  }, [])

  return (
    <div className="App">
      <div className="card">
        <h1>Docker + Python Flask + React + Vite</h1>
        <p className="subtitle">Template Project</p>
        
        <div className="content">
          <button onClick={fetchHello} disabled={loading}>
            {loading ? 'Loading...' : 'Test Backend Connection'}
          </button>
          
          {message && (
            <div className="message success">
              <strong>Success!</strong> {message}
            </div>
          )}
          
          {error && (
            <div className="message error">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        <div className="info">
          <p>✅ React with Vite</p>
          <p>✅ Python Flask Backend</p>
          <p>✅ Nginx Reverse Proxy</p>
          <p>✅ Docker Hot Reload</p>
        </div>
      </div>
    </div>
  )
}

export default App


