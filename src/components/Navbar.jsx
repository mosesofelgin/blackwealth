import { NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/directory', 'Business Directory'],
  ['/submit', 'Submit Your Business'],
  ['/resources', 'Resources'],
  ['/community', 'Community'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-richBlack/95 backdrop-blur">
      <div className="section-wrap flex items-center justify-between py-4">
        <NavLink to="/" className="text-lg font-bold text-gold">The Marketplace Directory</NavLink>
        <nav className="hidden gap-4 text-sm md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({isActive}) => isActive ? 'text-gold' : 'text-white/85 hover:text-gold'}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
