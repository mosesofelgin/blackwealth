import SectionHeader from '../components/SectionHeader'
import CTAButton from '../components/CTAButton'

const values = [
  { icon: '🏛️', title: 'Legacy', desc: 'Rooted in the spirit of Black Wall Street and the Chicago tradition of self-determination.' },
  { icon: '💡', title: 'Empowerment', desc: 'Providing tools, visibility, and community to help Black entrepreneurs thrive.' },
  { icon: '🔄', title: 'Circulation', desc: 'Every dollar spent at a Black-owned business is a vote for community prosperity.' },
  { icon: '🌱', title: 'Growth', desc: 'Building an ecosystem where businesses and individuals grow together, generation after generation.' },
]

export default function AboutPage() {
  return (
    <div className="page-section">
      <div className="section-wrap">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="About Us"
            title="About The Movement"
            subtitle="The Marketplace Magazine & Directory is more than a business listing — it's a platform for economic empowerment."
          />

          <div className="mt-8 space-y-5 text-base text-white/65 leading-relaxed">
            <p>
              Inspired by the ideals of Black Wall Street and the legacy of Chicago's South Side, we are building a modern economic ecosystem that celebrates Black enterprise, recirculates dollars within the community, and creates practical pathways to long-term prosperity.
            </p>
            <p>
              Our mission is simple: connect Black-owned businesses with the customers who are actively seeking to support them. We believe that economic power begins with visibility, and that every dollar circulated within the community is a brick in the foundation of generational wealth.
            </p>
            <p>
              We are a community-first platform. That means our directory, resources, and tools are designed with the needs of Black entrepreneurs and consumers at the center — not as an afterthought.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h2 className="section-header mb-8 text-center">Our Values</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="card p-6 text-center">
                <div className="text-3xl" aria-hidden="true">{icon}</div>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/55">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 card p-8 text-center">
          <h2 className="text-xl font-bold">Ready to be part of the movement?</h2>
          <p className="mt-2 text-sm text-white/60">
            List your business, explore the directory, or join the community waitlist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <CTAButton to="/directory" variant="primary">Browse the Directory</CTAButton>
            <CTAButton to="/submit" variant="secondary">List Your Business</CTAButton>
          </div>
        </div>
      </div>
    </div>
  )
}
