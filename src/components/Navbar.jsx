import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/directory', label: 'Directory' },
  { to: '/resources', label: 'Resources' },
  { to: '/community', label: 'Community' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-gold' : 'text-white/70 hover:text-white'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
      isActive ? 'bg-gold/10 text-gold' : 'text-white/80 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-richBlack/90 backdrop-blur-md">
      <nav
        className="section-wrap flex h-16 items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex flex-col leading-none rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-richBlack"
          aria-label="Marketplace Magazine and Directory — Home"
        >
          <span className="text-base font-bold text-gold tracking-tight">Marketplace</span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-white/50">
            Magazine &amp; Directory
          </span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex" role="list">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass} end={to === '/'}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link to="/submit" className="btn-primary text-xs px-4 py-2">
            List Your Business
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white/70 hover:bg-white/5 hover:text-white md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-white/8 bg-richBlack/95 px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="space-y-1" role="list">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={mobileLinkClass}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-white/8 pt-4">
            <Link
              to="/submit"
              className="btn-primary w-full justify-center"
              onClick={() => setOpen(false)}
            >
              List Your Business
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
