import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center mt-24 pb-10 md:pb-0 pt-10">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent z-10"></div>
        <Image
          src="/images/hero-bg.jpeg"
          alt=""
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-20 w-full">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-gold/10 border border-accent-gold/20 w-fit">
            <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-gold">
              Industry Leader
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black lg:tracking-tighter leading-tight lg:leading-none uppercase">
            Excellence in <br />
            <span className="gold-gradient-text">construction</span> & facility
            management
          </h2>
          <p className="text-lg text-white/70 font-light leading-relaxed max-w-lg">
            Heights of luxury. Builing excellence, managing greatness, <span className="text-accent-gold">all in
            comfort.</span>
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <button className="bg-accent-gold hover:bg-accent-gold-light text-black font-bold uppercase tracking-widest px-8 py-4 rounded transition-all duration-500 cursor-pointer">
              Request Quote
            </button>
            <button className="border border-white/20 hover:border-accent-gold text-white font-bold uppercase tracking-widest px-8 py-4 rounded transition-all duration-500 cursor-pointer">
              View Projects
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overlay */}

      <div className="absolute bottom-0 right-0 z-20 hidden lg:flex bg-primary border-t border-l border-accent-gold/30 p-10 gap-12">
        <div>
          <p className="text-3xl font-bold text-accent-gold">50+</p>
          <p className="text-[10px] uppercase tracking-widest text-white/50">
            Projects Completed
          </p>
        </div>
        <div>
          <p className="text-3xl font-bold text-accent-gold">10</p>
          <p className="text-[10px] uppercase tracking-widest text-white/50">
            Years Experience
          </p>
        </div>
        <div>
          <p className="text-3xl font-bold text-accent-gold">95%</p>
          <p className="text-[10px] uppercase tracking-widest text-white/50">
            Client Rentention
          </p>
        </div>
      </div>
    </section>
  );
}
