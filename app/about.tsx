import Image from "next/image"
export default function About() {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto py-24 border-t border-text-secondary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12"><h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Discover</h2><h3 className="text-4xl md:text-6xl font-black text-text-primary tracking-tighter">About Me</h3></div>
      <div className="px-6 md:px-12 grid md:grid-cols-3 gap-10 items-center">
        <Image src="/images/portfolio-hero.webp" alt="Omika Dulwan" width={720} height={899} className="rounded-2xl" />
        <div className="md:col-span-2 text-text-secondary leading-relaxed space-y-5">
          <p>I’m a second-year BSc (Hons) Computer Science undergraduate at the University of Westminster, interested in backend engineering and full-stack development.</p>
          <p>I’m currently learning React, Node.js, Express and MongoDB, along with cloud and DevOps fundamentals.</p>
          <p>My studies include object-oriented programming, enterprise application development, software engineering, database management, requirements engineering and system architecture.</p>
          <p className="text-text-primary font-semibold">Omika Dulwan, Sri Lanka</p>
        </div>
      </div>
    </section>
  )
}
