/**
 * Badge — small pill label.
 * color: 'gold' | 'green' | 'red' | 'default'
 */
export default function Badge({ children, color = 'gold' }) {
  const colorMap = {
    gold: 'bg-gold/15 text-gold border border-gold/30',
    green: 'bg-wealthGreen/15 text-wealthGreenLight border border-wealthGreen/30',
    red: 'bg-deepRed/20 text-red-300 border border-deepRed/40',
    default: 'bg-white/10 text-white/70 border border-white/15',
  }
  return (
    <span className={`badge ${colorMap[color] ?? colorMap.default}`}>
      {children}
    </span>
  )
}
