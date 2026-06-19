import Link from 'next/link'

function BriefcaseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  )
}

export default function PortalHome() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{ background: 'radial-gradient(ellipse 90% 55% at 50% -15%, #2d1054 0%, #0d0618 65%)' }}
    >
      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* Header pill */}
        <div className="mb-12 px-5 py-2 rounded-full border border-white/15 text-white/50 text-xs tracking-[0.25em]">
          VISIONARI · SANTA BARBARA
        </div>

        {/* Title */}
        <h1 className="font-serif text-6xl md:text-8xl text-center mb-6 leading-tight">
          Partnership{' '}
          <em className="gradient-text not-italic">Portal</em>
        </h1>

        {/* Subtitle */}
        <p className="text-white/50 text-center text-lg md:text-xl max-w-lg mb-16 leading-relaxed">
          A private space pairing local Santa Barbara businesses with local creators.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-16">
          <Link
            href="/businesses"
            className="group portal-card p-8 hover:bg-white/[0.06] transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-6">
              <BriefcaseIcon />
            </div>
            <h2 className="font-serif text-3xl mb-3">I&apos;m a Business</h2>
            <p className="text-white/50 mb-8 leading-relaxed text-sm">
              Get listed in the directory. Local creators apply to you in exchange for what you offer.
            </p>
            <span className="text-white text-sm font-medium inline-flex items-center gap-2">
              Get listed{' '}
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </span>
          </Link>

          <Link
            href="/creators"
            className="group portal-card p-8 hover:bg-white/[0.06] transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-6">
              <CameraIcon />
            </div>
            <h2 className="font-serif text-3xl mb-3">I&apos;m a Creator</h2>
            <p className="text-white/50 mb-8 leading-relaxed text-sm">
              Browse local businesses and the free perks they&apos;re offering in exchange for content.
            </p>
            <span className="text-white text-sm font-medium inline-flex items-center gap-2">
              Browse businesses{' '}
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </span>
          </Link>
        </div>

        {/* Back link */}
        <a
          href="https://visionaricontent.com"
          className="text-white/30 text-sm hover:text-white/50 transition-colors"
        >
          ← Back to visionaricontent.com
        </a>
      </div>
    </div>
  )
}
