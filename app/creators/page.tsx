'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { supabase, Business } from '@/lib/supabase'
import PasswordGate from '@/components/PasswordGate'
import SignUpModal from '@/components/SignUpModal'

const CATEGORIES = ['All', 'Art & Entertainment', 'Services', 'Food & Drink', 'Fitness', 'Retail']

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15,3 21,3 21,9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function BusinessCard({
  business,
  onSignUp,
  alreadySignedUp,
}: {
  business: Business
  onSignUp: (b: Business) => void
  alreadySignedUp: boolean
}) {
  return (
    <div className="portal-card p-6 flex flex-col">
      <div className="flex items-start gap-2 mb-4 flex-wrap">
        <span className="text-white/40 text-xs tracking-widest uppercase">{business.category}</span>
        <span className="text-white/20 text-xs">·</span>
        <span className="text-white/40 text-xs tracking-widest uppercase">{business.neighborhood}</span>
      </div>

      <h3 className="font-serif text-2xl mb-3 leading-tight">{business.name}</h3>
      <p className="text-white/50 text-sm leading-relaxed flex-1 mb-5">{business.description}</p>

      {business.offer && (
        <div className="mb-5 text-xs text-white/40 bg-white/5 rounded-lg px-3 py-2 leading-relaxed">
          🎁 {business.offer}
        </div>
      )}

      <div className="flex items-center justify-between mt-auto">
        {business.instagram_url ? (
          <a
            href={business.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/40 text-sm hover:text-white/60 transition-colors"
          >
            <InstagramIcon />
            <span>Instagram</span>
            <ExternalLinkIcon />
          </a>
        ) : (
          <div />
        )}

        <button
          onClick={() => onSignUp(business)}
          disabled={alreadySignedUp}
          className={`text-white text-sm font-semibold px-5 py-2 rounded-full transition-all cursor-pointer ${
            alreadySignedUp
              ? 'bg-white/10 text-white/40 cursor-default'
              : 'gradient-bg hover:opacity-90'
          }`}
        >
          {alreadySignedUp ? 'Signed up ✓' : 'Sign up'}
        </button>
      </div>
    </div>
  )
}

export default function CreatorsPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null)
  const [signedUpIds, setSignedUpIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const auth = sessionStorage.getItem('creator_auth')
    if (auth === 'true') setAuthenticated(true)
  }, [])

  useEffect(() => {
    if (!authenticated) return

    async function fetchBusinesses() {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .order('created_at', { ascending: true })

      if (!error && data) setBusinesses(data)
      setLoading(false)
    }

    fetchBusinesses()
  }, [authenticated])

  const filtered = useMemo(() => {
    return businesses.filter(b => {
      const matchesCategory = activeCategory === 'All' || b.category === activeCategory
      const q = search.toLowerCase()
      const matchesSearch =
        !search ||
        b.name.toLowerCase().includes(q) ||
        b.neighborhood.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        (b.offer && b.offer.toLowerCase().includes(q))
      return matchesCategory && matchesSearch
    })
  }, [businesses, search, activeCategory])

  function handleAuth() {
    sessionStorage.setItem('creator_auth', 'true')
    setAuthenticated(true)
  }

  function handleSignUpSuccess() {
    if (selectedBusiness) {
      setSignedUpIds(prev => new Set([...prev, selectedBusiness.id]))
    }
    setSelectedBusiness(null)
  }

  if (!authenticated) {
    return <PasswordGate onAuthenticated={handleAuth} />
  }

  return (
    <div
      className="min-h-screen px-4 py-8"
      style={{ background: 'radial-gradient(ellipse 90% 40% at 50% -5%, #2d1054 0%, #0d0618 55%)' }}
    >
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-white/40 text-sm hover:text-white/60 transition-colors mb-10"
        >
          ← Portal
        </Link>

        <div className="mb-8">
          <h1 className="font-serif text-5xl md:text-6xl mb-3 leading-tight">
            Local businesses in need of content
          </h1>
          <p className="text-white/50 text-lg">
            Sign up for any that fit your voice — you&apos;re matched instantly.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col lg:flex-row gap-3 mb-8 items-start">
          <input
            type="text"
            placeholder="Search businesses, neighborhoods, offers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="portal-input lg:max-w-sm"
          />
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'gradient-bg text-white'
                    : 'border border-white/15 text-white/50 hover:text-white/70 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-white/40 text-center py-24">Loading businesses...</div>
        ) : filtered.length === 0 ? (
          <div className="text-white/40 text-center py-24">No businesses found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(business => (
              <BusinessCard
                key={business.id}
                business={business}
                onSignUp={setSelectedBusiness}
                alreadySignedUp={signedUpIds.has(business.id)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedBusiness && (
        <SignUpModal
          business={selectedBusiness}
          onClose={() => setSelectedBusiness(null)}
          onSuccess={handleSignUpSuccess}
        />
      )}
    </div>
  )
}
