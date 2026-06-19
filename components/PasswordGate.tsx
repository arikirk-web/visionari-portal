'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PasswordGate({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setChecking(true)
    setError('')

    const res = await fetch('/api/auth/creator', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })

    if (res.ok) {
      onAuthenticated()
    } else {
      setError('Incorrect access code. Try again.')
    }
    setChecking(false)
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: 'radial-gradient(ellipse 90% 55% at 50% -15%, #2d1054 0%, #0d0618 65%)' }}
    >
      <Link
        href="/"
        className="absolute top-8 left-8 text-white/30 text-sm hover:text-white/50 transition-colors"
      >
        ← Portal
      </Link>

      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="font-serif text-3xl mb-2">Creator Access</h1>
          <p className="text-white/40 text-sm">Enter your access code to browse local businesses.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Access code"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="portal-input text-center text-lg tracking-widest"
            autoFocus
          />

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={checking || !password}
            className="gradient-bg w-full py-3.5 rounded-full text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {checking ? 'Checking...' : 'Enter'}
          </button>
        </form>
      </div>
    </div>
  )
}
