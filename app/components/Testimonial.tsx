import Image from "next/image";

export function Testimonial() {
  return (
    <section className="py-24 bg-background-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <h3 className="text-accent-gold text-xs font-bold uppercase tracking-[0.3em] mb-4">
            Success Stories
          </h3>
          <h2 className="text-4xl font-bold">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-10 bg-primary rounded border border-white/5 flex flex-col gap-6">
            <p className="text-lg italic text-white/80">
              "Apex Veluria transformed our vision into a reality that far
              exceeded our expectations. Their attention to detail in the
              contruction of our headquarters was impeccable."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-accent-gold/20">
                <Image
                  src="/images/brand-logo.jpeg"
                  alt="Jonathan Sterling"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-sm">Jonathan Sterling</p>
                <p className="text-xs text-white/40 tracking-widest uppercase">
                  CEO, Sterling Dynamics
                </p>
              </div>
            </div>
          </div>
          <div className="p-10 bg-primary rounded border border-white/5 flex flex-col gap-6">
            <p className="text-lg italic text-white/80">
              "The facility management team is proactive and incredibly
              efficient. Our properties have never been better maintained, and
              the value continues to rise."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-accent-gold/20">
                <Image
                  src="/images/brand-logo.jpeg"
                  alt="Jonathan Sterling"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-sm">Jonathan Sterling</p>
                <p className="text-xs text-white/40 tracking-widest uppercase">
                  CEO, Sterling Dynamics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
