import { resources } from '../data/businesses'
import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const resourceMeta = {
  'Black Wall Street': {
    icon: '🏛️',
    desc: 'Learn about the historic Greenwood District in Tulsa — a thriving Black economic hub that became a blueprint for community wealth-building.',
    tag: 'History',
  },
  'Recycling Our Dollars': {
    icon: '♻️',
    desc: 'Understand the power of circulating dollars within the Black community and how collective spending creates lasting economic impact.',
    tag: 'Economics',
  },
  'Multiple Streams of Income': {
    icon: '📈',
    desc: 'Strategies for diversifying your income through side businesses, investments, digital products, and passive income vehicles.',
    tag: 'Income',
  },
  'Best Businesses to Start': {
    icon: '🚀',
    desc: 'A curated list of high-demand, low-barrier businesses that Black entrepreneurs can launch with minimal capital.',
    tag: 'Entrepreneurship',
  },
  'Credit Building': {
    icon: '💳',
    desc: 'Step-by-step guidance on building, repairing, and leveraging credit to access capital and create financial opportunities.',
    tag: 'Finance',
  },
  'Business Formation': {
    icon: '📋',
    desc: 'Everything you need to know about LLCs, S-Corps, EINs, business banking, and legally structuring your enterprise.',
    tag: 'Legal',
  },
  'AI Tools for Entrepreneurs': {
    icon: '🤖',
    desc: 'Discover how AI-powered tools can automate tasks, enhance marketing, improve customer service, and scale your business faster.',
    tag: 'Technology',
  },
  'Investing Basics': {
    icon: '💰',
    desc: 'An accessible introduction to stocks, ETFs, real estate, and retirement accounts — building wealth for the next generation.',
    tag: 'Investing',
  },
}

const tagColors = {
  History: 'bg-deepRed/20 text-red-300 border border-deepRed/40',
  Economics: 'bg-wealthGreen/15 text-green-300 border border-wealthGreen/30',
  Income: 'bg-gold/15 text-gold border border-gold/30',
  Entrepreneurship: 'bg-blue-500/15 text-blue-300 border border-blue-500/30',
  Finance: 'bg-purple-500/15 text-purple-300 border border-purple-500/30',
  Legal: 'bg-orange-500/15 text-orange-300 border border-orange-500/30',
  Technology: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30',
  Investing: 'bg-yellow-500/15 text-yellow-300 border border-yellow-500/30',
}

export default function ResourcesPage() {
  return (
    <div className="page-section">
      <div className="section-wrap">
        <SectionHeader
          eyebrow="Wealth Resources"
          title="Knowledge Is the Foundation"
          subtitle="Curated educational content to support your journey toward financial independence, business ownership, and generational wealth."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {resources.map((r) => {
            const meta = resourceMeta[r] ?? { icon: '📖', desc: 'Curated educational content coming soon.', tag: 'Resource' }
            return (
              <article key={r} className="card-hover flex flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-3xl" aria-hidden="true">{meta.icon}</span>
                  <span className={`badge text-[10px] ${tagColors[meta.tag] ?? 'bg-white/10 text-white/60'}`}>
                    {meta.tag}
                  </span>
                </div>
                <h2 className="mt-4 font-semibold leading-snug">{r}</h2>
                <p className="mt-2 flex-1 text-sm text-white/55 leading-relaxed">{meta.desc}</p>
                <p className="mt-4 text-xs font-medium text-gold/70">Content coming soon →</p>
              </article>
            )
          })}
        </div>

        <div className="mt-16 card p-8 text-center">
          <h2 className="text-xl font-bold">Have a resource to share?</h2>
          <p className="mt-2 text-sm text-white/60">
            We welcome contributions from community members. Reach out to suggest articles, guides, or tools.
          </p>
          <CTAButton to="/contact" variant="secondary" className="mt-5">
            Suggest a Resource
          </CTAButton>
        </div>
      </div>
    </div>
  )
}
