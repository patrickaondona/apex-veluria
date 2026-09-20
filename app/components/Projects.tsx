
import Image from "next/image";

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <h3 className="text-accent-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">Portfolio</h3>
          <h2 className="text-4xl font-bold">Featured Projects</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group relative overflow-hidden rounded aspect-[4/5]">
            <Image fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" alt="Luxury Villa" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <p className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-2">Residential</p>
              <h4 className="text-xl font-bold">The Velvet Heights</h4>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded aspect-[4/5]">
            <Image fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" alt="Luxury Villa" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <p className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-2">Residential</p>
              <h4 className="text-xl font-bold">The Velvet Heights</h4>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded aspect-[4/5]">
            <Image fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" alt="Luxury Villa" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <p className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-2">Residential</p>
              <h4 className="text-xl font-bold">The Velvet Heights</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
