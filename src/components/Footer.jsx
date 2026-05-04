import { Link } from 'react-router-dom'

const footerLinks = {
  Directory: [
    { to: '/directory', label: 'Browse Businesses' },
    { to: '/submit', label: 'List Your Business' },
    { to: '/directory', label: 'Categories' },
  ],
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
    { to: '/community', label: 'Community' },
  ],
  Resources: [
    { to: '/resources', label: 'Wealth Resources' },
    { to: '/resources', label: 'Business Formation' },
    { to: '/resources', label: 'Credit Building' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-surface" role="contentinfo">
      <div className="section-wrap py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex flex-col leading-none" aria-label="Marketplace Magazine and Directory">
              <span className="text-lg font-bold text-gold">Marketplace</span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-white/50">
                Magazine &amp; Directory
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/55 leading-relaxed">
              Build Black Wealth. Circulate the Dollar. Strengthen the Community.
            </p>
            <p className="mt-4 text-xs text-white/30">
              Inspired by Black Wall Street &amp; Chicago legacy.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                {heading}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map(({ to, label }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Marketplace Magazine &amp; Directory. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Built for the community, by the community.
          </p>
        </div>
      </div>
    </footer>
  )
}
