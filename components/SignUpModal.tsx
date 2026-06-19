'use client'

import { useState } from 'react'
import { Business } from '@/lib/supabase'

export default function SignUpModal({
  business,
  onClose,
  onSuccess,
}: {
  business: Business
  onClose: () => void
  onSuccess: () => void
}) {
  const [form, setForm] = useState({ name: '', email: '', instagram_handle: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.instagram_handle) {
      setError('Please fill in all fields.')
      return
    }

    setSubmitting(true)
    setError('')

    const res = await fetch('/api/signups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        business_id: business.id,
        business_slug: business.slug,
        business_name: business.name,
        creator_name: form.name,
        email: form.email,
        instagram_handle: form.instagram_handle,
      }),
    })

    if (res.ok) {
      setSuccess(true)
      setTimeout(() => onSuccess(), 1800)
    } else {
      const data = await res.json()
      setError(data.error || 'Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative portal-card p-8 w-full max-w-md">
        {success ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="font-serif text-2xl mb-2">You&apos;re in!</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              We&apos;ll be in touch to connect you with {business.name}.
            </p>
          </div>
        ) : (
          <>
            <button
              onClick={onClose}
              className="absolute top-4 right-5 text-white/30 hover:text-white/60 transition-colors text-2xl leading-none"
            >
              ×
            </button>

            <div className="mb-6">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Signing up for</p>
              <h3 className="font-serif text-2xl">{business.name}</h3>
              {business.offer && (
                <p className="text-white/40 text-xs mt-2">🎁 {business.offer}</p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                className="portal-input"
                autoFocus
                required
              />
              <input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                className="portal-input"
                required
              />
              <input
                type="text"
                placeholder="Instagram handle (@yourhandle)"
                value={form.instagram_handle}
                onChange={e => update('instagram_handle', e.target.value)}
                className="portal-input"
                required
              />

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="gradient-bg w-full py-3.5 rounded-full text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer mt-2"
              >
                {submitting ? 'Signing up...' : 'Sign up'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
