export function CTA() {
  return (
    <section className="py-20 bg-accent-gold">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8 text-black">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-4xl font-black uppercase tracking-tight mb-2">Ready to Build Your Legacy?</h2>
          <p className="font-medium text-black/80">Partner with the leaders in luxury contruction and management.</p>
        </div>
        <button className="whitespace-nowrap bg-black text-white px-12 py-5 rounded uppercase font-black tracking-widest hover:bg-primary transition-all shadow-2xl cursor-pointer">Request Quote</button>
      </div>
    </section>
  );
}
