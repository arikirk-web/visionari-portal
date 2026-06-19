'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import Link from 'next/link'

type Signup = {
  id: string
  business_slug: string
  business_name: string
  creator_name: string
  email: string
  instagram_handle: string
  created_at: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function AdminPage() {
  const [signups, setSignups] = useState<Signup[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [groupByBusiness, setGroupByBusiness] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [clearingSlug, setClearingSlug] = useState<string | null>(null)

  const fetchSignups = useCallback(async () => {
    const res = await fetch('/api/signups')
    const data = await res.json()
    if (data.signups) setSignups(data.signups)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchSignups()
  }, [fetchSignups])

  const filtered = useMemo(() => {
    if (!search) return signups
    const q = search.toLowerCase()
    return signups.filter(
      s =>
        s.business_name.toLowerCase().includes(q) ||
        s.creator_name.toLowerCase().includes(q) ||
        s.instagram_handle.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
    )
  }, [signups, search])

  const businessGroups = useMemo(() => {
    const map = new Map<string, { name: string; slug: string; signups: Signup[] }>()
    for (const s of filtered) {
      if (!map.has(s.business_slug)) {
        map.set(s.business_slug, { name: s.business_name, slug: s.business_slug, signups: [] })
      }
      map.get(s.business_slug)!.signups.push(s)
    }
    return Array.from(map.values())
  }, [filtered])

  async function deleteOne(id: string) {
    setDeletingId(id)
    await fetch(`/api/signups?id=${id}`, { method: 'DELETE' })
    setSignups(prev => prev.filter(s => s.id !== id))
    setDeletingId(null)
  }

  async function clearAll(slug: string) {
    setClearingSlug(slug)
    await fetch(`/api/signups?business_slug=${encodeURIComponent(slug)}&all=true`, { method: 'DELETE' })
    setSignups(prev => prev.filter(s => s.business_slug !== slug))
    setClearingSlug(null)
  }

  function exportCSV() {
    const headers = ['Business', 'Creator Name', 'Email', 'Instagram', 'Signed Up']
    const rows = filtered.map(s => [
      s.business_name,
      s.creator_name,
      s.email,
      s.instagram_handle,
      new Date(s.created_at).toLocaleString(),
    ])
    const csv = [headers, ...rows]
      .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `creator-signups-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  function SignupRow({ s, showBusiness = true }: { s: Signup; showBusiness?: boolean }) {
    const handle = s.instagram_handle.replace(/^@/, '')
    return (
      <tr className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
        {showBusiness && (
          <td className="py-3 px-4 text-white/50 text-sm">{s.business_name}</td>
        )}
        <td className="py-3 px-4 text-sm text-white">{s.creator_name}</td>
        <td className="py-3 px-4 text-sm">
          <a
            href={`https://instagram.com/${handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            @{handle}
          </a>
        </td>
        <td className="py-3 px-4 text-sm">
          <a
            href={`mailto:${s.email}`}
            className="text-white/50 hover:text-white/70 transition-colors"
          >
            {s.email}
          </a>
        </td>
        <td className="py-3 px-4 text-white/30 text-xs whitespace-nowrap">{formatDate(s.created_at)}</td>
        <td className="py-3 px-4 text-right">
          <button
            onClick={() => deleteOne(s.id)}
            disabled={deletingId === s.id}
            className="text-red-400/50 hover:text-red-400 text-xs transition-colors disabled:opacity-40 cursor-pointer"
          >
            {deletingId === s.id ? '...' : 'Remove'}
          </button>
        </td>
      </tr>
    )
  }

  const colHeaders = (showBusiness: boolean) => (
    <tr>
      {showBusiness && (
        <th className="text-left py-3 px-4 text-white/25 text-xs uppercase tracking-wider font-medium">Business</th>
      )}
      <th className="text-left py-3 px-4 text-white/25 text-xs uppercase tracking-wider font-medium">Creator</th>
      <th className="text-left py-3 px-4 text-white/25 text-xs uppercase tracking-wider font-medium">Instagram</th>
      <th className="text-left py-3 px-4 text-white/25 text-xs uppercase tracking-wider font-medium">Email</th>
      <th className="text-left py-3 px-4 text-white/25 text-xs uppercase tracking-wider font-medium">Date</th>
      <th className="py-3 px-4" />
    </tr>
  )

  return (
    <div
      className="min-h-screen px-4 py-8"
      style={{ background: 'radial-gradient(ellipse 90% 40% at 50% -5%, #2d1054 0%, #0d0618 55%)' }}
    >
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-white/40 text-sm hover:text-white/60 transition-colors mb-8"
        >
          ← Portal
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-4xl mb-1">Creator Signups</h1>
            {!loading && (
              <p className="text-white/40 text-sm">
                {filtered.length} signup{filtered.length !== 1 ? 's' : ''} across{' '}
                {businessGroups.length} business{businessGroups.length !== 1 ? 'es' : ''}
              </p>
            )}
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={fetchSignups}
              className="px-4 py-2 rounded-lg border border-white/10 text-white/40 text-sm hover:text-white/60 hover:border-white/20 transition-all cursor-pointer"
            >
              Refresh
            </button>
            <button
              onClick={exportCSV}
              disabled={filtered.length === 0}
              className="px-4 py-2 rounded-lg border border-white/10 text-white/50 text-sm hover:text-white/70 hover:border-white/20 transition-all cursor-pointer disabled:opacity-30"
            >
              Export CSV
            </button>
            <button
              onClick={() => setGroupByBusiness(g => !g)}
              className={`px-4 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                groupByBusiness
                  ? 'gradient-bg text-white'
                  : 'border border-white/10 text-white/50 hover:text-white/70 hover:border-white/20'
              }`}
            >
              Group by business
            </button>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search by business, creator, Instagram, or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="portal-input mb-6"
        />

        {/* Content */}
        {loading ? (
          <div className="text-white/40 text-center py-24">Loading signups...</div>
        ) : filtered.length === 0 ? (
          <div className="portal-card p-16 text-center text-white/30">
            {search ? 'No signups match your search.' : 'No creator signups yet.'}
          </div>
        ) : groupByBusiness ? (
          <div className="space-y-5">
            {businessGroups.map(group => (
              <div key={group.slug} className="portal-card overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-xl">{group.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/50 text-xs">
                      {group.signups.length} signup{group.signups.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <button
                    onClick={() => clearAll(group.slug)}
                    disabled={clearingSlug === group.slug}
                    className="text-red-400/40 hover:text-red-400 text-xs transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    {clearingSlug === group.slug ? 'Clearing...' : 'Clear all'}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>{colHeaders(false)}</thead>
                    <tbody>
                      {group.signups.map(s => (
                        <SignupRow key={s.id} s={s} showBusiness={false} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="portal-card overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead>{colHeaders(true)}</thead>
              <tbody>
                {filtered.map(s => (
                  <SignupRow key={s.id} s={s} showBusiness />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
