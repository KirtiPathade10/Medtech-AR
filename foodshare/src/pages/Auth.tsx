import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

function saveUser(user: { email: string; password: string }) {
  localStorage.setItem('fs_user', JSON.stringify(user))
}

function getUser(): { email: string; password: string } | null {
  const raw = localStorage.getItem('fs_user')
  return raw ? JSON.parse(raw) : null
}

export default function Auth() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (mode === 'signup') {
      if (!email || !password) {
        setError('Please enter email and password')
        return
      }
      saveUser({ email, password })
      navigate('/role')
      return
    }

    const existing = getUser()
    if (existing && existing.email === email && existing.password === password) {
      navigate('/role')
    } else {
      setError('Invalid credentials. Try signing up.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMode('signin')}
            className={`flex-1 py-2 rounded-full transition-colors ${mode === 'signin' ? 'bg-brandGreen text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2 rounded-full transition-colors ${mode === 'signup' ? 'bg-brandGreen text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brandGreen"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brandGreen"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brandGreen text-white font-semibold hover:brightness-95 transition"
          >
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  )
}
