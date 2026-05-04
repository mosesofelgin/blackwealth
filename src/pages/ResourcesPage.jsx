import { resources } from '../data/businesses'

export default function ResourcesPage() {
  return <section className="section-wrap py-10"><h1 className="text-4xl font-bold">Wealth-Building Resources</h1><div className="mt-6 grid gap-4 md:grid-cols-2">{resources.map((item)=><article key={item} className="rounded-xl border border-white/10 bg-white/5 p-5"><h2 className="text-xl font-semibold">{item}</h2><p className="mt-2 text-white/80">Curated educational content coming soon to support business growth and financial empowerment.</p></article>)}</div></section>
}
