
import { FaToolbox, FaBolt, FaTint, FaTree } from "react-icons/fa";
export const Maintenance = () => {
  return (
    <section
      className="py-24 bg-primary border-y border-white/5"
      id="maintenance"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <h3 className="text-center text-accent-gold text-xs font-bold uppercase tracking-[0.3em] mb-20">
          Heritage & Innovation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-background-dark border border-accent-gold/20 flex items-center justify-center">
              <FaToolbox size={20} className="text-accent-gold" />
            </div>
            <h5 className="font-bold text-lg uppercase tracking-tight">
              Remodeling
            </h5>
            <p className="text-xs text-white/50 uppercase leading-loose tracking-widest">
              Dilapidated Building
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-background-dark border border-accent-gold/20 flex items-center justify-center">
              <FaBolt size={20} className="text-accent-gold" />
            </div>
            <h5 className="font-bold text-lg uppercase tracking-tight">
              Predictive PDM
            </h5>
            <p className="text-xs text-white/50 uppercase leading-loose tracking-widest">
              Electrical Systems
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-background-dark border border-accent-gold/20 flex items-center justify-center">
              <FaTint size={20} className="text-accent-gold" />
            </div>
            <h5 className="font-bold text-lg uppercase tracking-tight">
              Plumbing
            </h5>
            <p className="text-xs text-white/50 uppercase leading-loose tracking-widest">
              Infrastruture Maintenance
            </p>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-background-dark border border-accent-gold/20 flex items-center justify-center">
              <FaTree size={20} className="text-accent-gold" />
            </div>
            <h5 className="font-bold text-lg uppercase tracking-tight">
              Landscape & Wood
            </h5>
            <p className="text-xs text-white/50 uppercase leading-loose tracking-widest">
              Aesthetic Preservation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
