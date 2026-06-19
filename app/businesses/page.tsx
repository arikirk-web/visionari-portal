'use client'

import { useState } from 'react'
import Link from 'next/link'

const CATEGORIES = ['Art & Entertainment', 'Services', 'Food & Drink', 'Fitness', 'Retail']

export default function BusinessesPage() {
  const [form, setForm] = useState({
    name: '',
    category: '',
    neighborhood: '',
    instagram_url: '',
    description: '',
    offer: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.category || !form.neighborhood || !form.description || !form.offer) {
      setError('Please fill in all required fields.')
      return
    }

    setSubmitting(true)
    setError('')

    const res = await fetch('/api/businesses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      setSuccess(true)
    } else {
      const data = await res.json()
      setError(data.error || 'Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <div
      className="min-h-screen px-4 py-8"
      style={{ background: 'radial-gradient(ellipse 90% 40% at 50% -5%, #2d1054 0%, #0d0618 55%)' }}
    >
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-white/40 text-sm hover:text-white/60 transition-colors mb-10"
        >
          ← Portal
        </Link>

        {/* Hero */}
        <div className="mb-12">
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">FOR LOCAL BUSINESSES</p>
          <h1 className="font-serif text-6xl md:text-7xl mb-6 leading-tight">
            Add your <em className="gradient-text not-italic">business</em>.
          </h1>
          <p className="text-white/50 text-lg leading-relaxed max-w-xl">
            Free to list. Add your details below and you&apos;ll show up instantly for local creators browsing the directory.
          </p>
        </div>

        {success ? (
          <div className="portal-card p-12 text-center">
            <div className="text-5xl mb-5">🎉</div>
            <h2 className="font-serif text-3xl mb-3">You&apos;re listed!</h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              Your business is now live in the directory. Local creators can start signing up.
            </p>
            <Link
              href="/creators"
              className="text-white/50 text-sm hover:text-white/70 transition-colors"
            >
              View the creator directory →
            </Link>
          </div>
        ) : (
          <div className="portal-card p-8">
            <h2 className="font-serif text-2xl mb-2">Add your business</h2>
            <p className="text-white/40 text-sm mb-8">
              Free. No approval needed — your listing appears immediately.{' '}
              <strong className="text-white/65 font-medium">
                The better the perks you offer, the more likely a creator will pick you.
              </strong>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Business name"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                className="portal-input"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={form.category}
                  onChange={e => update('category', e.target.value)}
                  className="portal-input appearance-none"
                  required
                >
                  <option value="" disabled>Select a category</option>
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Neighborhood (e.g. Funk Zone)"
                  value={form.neighborhood}
                  onChange={e => update('neighborhood', e.target.value)}
                  className="portal-input"
                  required
                />
              </div>

              <input
                type="url"
                placeholder="Instagram URL (https://instagram.com/yourhandle)"
                value={form.instagram_url}
                onChange={e => update('instagram_url', e.target.value)}
                className="portal-input"
              />

              <textarea
                placeholder="Short description of your business"
                value={form.description}
                onChange={e => update('description', e.target.value)}
                className="portal-input resize-none h-28"
                required
              />

              <textarea
                placeholder="What you'll offer creators (e.g. free meal, outfit, class pass)"
                value={form.offer}
                onChange={e => update('offer', e.target.value)}
                className="portal-input resize-none h-28"
                required
              />

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="gradient-bg w-full py-4 rounded-full text-white font-semibold text-base hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {submitting ? 'Publishing...' : 'Publish listing'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
