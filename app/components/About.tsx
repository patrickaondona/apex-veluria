import Image from "next/image";
import { FaCheck } from "react-icons/fa";

export const About = () => {
  return (
    <section
      className="relative py-24 bg-background-dark overflow-hidden"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square">
          <div className="aspect-square bg-accent-gold/5 rounded absolute -top-8 -left-8 w-full h-full"></div>
          <Image
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="relative z-10 object-cover rounded shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            alt="Construction team in high-vis vests"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVI17Z5HubsK0V_Kk9uHLiDgum9hSipkRufsRsnZlXvKBGZNZyYYsB3M-c1NtepdQXf4t0h-uK8JPi2Bsfug-928kMG3gN0eqquo33d2cg4UDvOAvh4RZEQ73nXGxHpmWuB_u5znN3oXE2VRwl6nDBMOqaf3Nd5NkUR4gDI67r8CgYIq9EqEoGDiaQs4euUEN9Jt7sQ57gG6yonBWvr-aRaDC5ME2lR_Iy6aB5Pj8qYikqDD8rUZcDDRMMM49-OQ8p0nz18AEYfw8"
            data-alt="Professional construction engineers in high visibility safety gear"
          />
          <div className="absolute -bottom-6 -right-6 z-10 bg-accent-gold p-8 rounded shadow-xl">
            <p className="text-black font-black text-4xl italic leading-none">
              SAFETY FIRST
            </p>
            <p className="text-black/70 text-xs font-bold uppercase tracking-widest mt-1">
              Our uncompromising standard
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="text-4xl font-bold tracking-tight">
            Building Legacy Through Precision
          </h2>
          <div className="space-y-6 text-white/70 leading-relaxed font-light">
            <p>
              At Apex Veluria, we believe that construction is more than just
              steel and concrete. It's about creating spaces that inspire and
              function flawlessly. Our team of experts combines decades of
              technical knowledge with a passion for architectural luxury.
            </p>
            <p>
              Whether we are remodeling a historic landmark or implementing
              predictive maintenance for a skyscraper's electrical grid, our
              focus remains on longevity, sustainability, and the highest safety
              protocols.
            </p>
          </div>
          <ul className="space-y-8">
            <li className="flex items-center gap-3">
              <FaCheck
                size={15}
                className="text-accent-gold rounded-full border border-accent-gold p-0.5"
              />
              <span className="text-sm font-medium">
                Certified Structural Engineers
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck
                size={15}
                className="text-accent-gold rounded-full border border-accent-gold p-0.5"
              />
              <span className="text-sm font-medium">
                Eco-friendly Construction Materials
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheck
                size={15}
                className="text-accent-gold rounded-full border border-accent-gold p-0.5"
              />
              <span className="text-sm font-medium">
                24/7 Rapid Response Maintenance Team
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
