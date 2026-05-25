import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError('Username dan password wajib diisi.')
      return
    }
    const role = login(username, password)
    if (role === 'admin') navigate('/admin')
    else navigate('/about')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: 'radial-gradient(ellipse at 60% 40%, #2d1b4e 0%, #1A1A2E 60%)'
      }}
    >
      {/* decorative blob */}
      <div className="absolute top-20 right-32 w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: '#FF6B35' }} />
      <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full opacity-10 blur-3xl"
        style={{ background: '#7b2fff' }} />

      <div className="w-full max-w-sm relative z-10 animate-fadeInUp">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl font-bold text-white mb-1">
            Toko<span className="text-primary">Happy</span>
          </h1>
          <p className="text-gray-400 text-sm font-body">Masuk ke akunmu dulu ya</p>
        </div>

        <div className="glass rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-body">Username</label>
              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-body">Password</label>
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm font-body">{error}</p>
            )}

            <button type="submit" className="btn-primary w-full py-2.5 mt-2">
              Masuk
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-5 font-body">
            Hint: admin/admin untuk role admin, sisanya jadi member
          </p>
        </div>
      </div>
    </div>
  )
}
