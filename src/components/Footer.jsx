export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-8 text-sm text-white/70">
      <div className="section-wrap flex flex-col items-start justify-between gap-2 sm:flex-row">
        <p>Build Black Wealth. Circulate the Dollar. Strengthen the Community.</p>
        <p>© {new Date().getFullYear()} Marketplace Magazine & Directory</p>
      </div>
    </footer>
  )
}
