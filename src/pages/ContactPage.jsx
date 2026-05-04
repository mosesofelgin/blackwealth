export default function ContactPage() {
  return <section className="section-wrap py-10"><h1 className="text-4xl font-bold">Contact</h1><form className="mt-6 max-w-2xl space-y-3"><input className="w-full rounded-md bg-white/10 p-3" placeholder="Name"/><input className="w-full rounded-md bg-white/10 p-3" placeholder="Email"/><textarea rows="5" className="w-full rounded-md bg-white/10 p-3" placeholder="Message"></textarea><button className="rounded-md bg-gold px-4 py-2 font-semibold text-black">Send Message</button></form></section>
}
