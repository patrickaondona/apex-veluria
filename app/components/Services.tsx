import Link from "next/link";
import {
  FaArrowRight,
  FaDraftingCompass,
  FaPaintRoller,
  FaBuilding,
} from "react-icons/fa";

export function Services() {
  return (
    <section id="services" className="py-24 bg-background-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <h3 className="text-accent-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">
              What We Do
            </h3>
            <h2 className="text-4xl font-bold tracking-tight">
              Facility Management Solutions
            </h2>
            <p className="text-white/60 mt-4 leading-relaxed">
              Ensuring safe, efficient, and well-maintained environments for
              high-end corporate and residential properties across the globe.
            </p>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 text-accent-gold hover:text-accent-gold/70 uppercase text-sm tracking-widest transition-colors duration-300 font-bold"
          >
            View All Services <FaArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group p-8 bg-primary border border-white/5 hover:border-accent-gold/50 transition-all duration-500 rounded flex flex-col gap-6">
            <FaDraftingCompass
              size={32}
              className="text-accent-gold group-hover:scale-110 transition-transform"
            />
            <div>
              <h4 className="text-xl font-bold mb-3">
                Luxury Construction Services
              </h4>
              <p className="text-white/50 text-sm leading-relaxed">
                From concept to completion, we deliver iconic residential and
                commercial landmarks with surgical precision.
              </p>
            </div>
          </div>
          <div className="group p-8 bg-primary border border-white/5 hover:border-accent-gold/50 transition-all duration-500 rounded flex flex-col gap-6">
            <FaPaintRoller
              size={32}
              className="text-accent-gold group-hover:scale-110 transition-transform"
            />
            <div>
              <h4 className="text-xl font-bold mb-3">
                Interior and Product Design
              </h4>
              <p className="text-white/50 text-sm leading-relaxed">
                Creating bespoke, high-end interiors that blend aesthetic
                grandeur with functional modern living.
              </p>
            </div>
          </div>
          <div className="group p-8 bg-primary border border-white/5 hover:border-accent-gold/50 transition-all duration-500 rounded flex flex-col gap-6">
            <FaBuilding
              size={32}
              className="text-accent-gold group-hover:scale-110 transition-transform"
            />
            <div>
              <h4 className="text-xl font-bold mb-3">
                Facility Management and Maintenance
              </h4>
              <p className="text-white/50 text-sm leading-relaxed">
                Comprehensive maintenance and infrastructure management to
                ensure your assets remain in pristine condition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
