import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  // FaWhatsapp,
  FaTwitter,
  // FaXing,
  FaFacebook,
} from "react-icons/fa";

export function Footer() {
  return (
    <footer
      className="bg-primary pt-20 pb-10 border-t border-accent-gold/20"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand-logo.jpeg"
                alt="Apex Veluria logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-primary/60 object-cover shadow-[0_0_25px_rgba(212,175,55,0.25)]"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white">
                  Apex
                </p>
                <p className="font-heading text-lg text-accent-gold">Veluria</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Redefining the standards of luxury construction and comprehensive
              facility management for a modern world.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="group w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-accent-gold transition-colors"
              >
                <FaInstagram className="text-white/80 group-hover:text-accent-gold transition-colors" />
              </Link>
              <Link
                href="#"
                className="group w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-accent-gold transition-colors"
              >
                <FaFacebook className="text-white/80 group-hover:text-accent-gold transition-colors" />
              </Link>
              <Link
                href="#"
                className="group w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-accent-gold transition-colors"
              >
                <FaTwitter className="text-white/80 group-hover:text-accent-gold transition-colors" />
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-white/40 text-sm">
              <li><Link href="/about" className="hover:text-accent-gold transition-colors">Residential Construction</Link></li>
              <li><Link href="/services" className="hover:text-accent-gold transition-colors">Corporate Maintenance</Link></li>
              <li><Link href="/projects" className="hover:text-accent-gold transition-colors">Safety Protocols</Link></li>
              <li><Link href="/contact" className="hover:text-accent-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-2">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Get In Touch</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-accent-gold text-xs tracking-widest font-bold uppercase">Inquiries</p>
                <Link href="#" className="text-sm text-white/50 hover:text-accent-gold transition-colors">+234 (0) 801 234 5678</Link>
                <Link href="#" className="text-sm text-white/50 hover:text-accent-gold transition-colors">+234 (0) 801 234 5678</Link>
                <Link href="#" className="text-sm text-white/50 hover:text-accent-gold transition-colors">hello@apexveluria.com</Link>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-accent-gold text-xs tracking-widest font-bold uppercase">Office Location</p>
                <p className="text-sm text-white/60">Victoria Island, Lagos, Nigeria, 24th Floor, Skyline Towers</p>
                <p className="text-sm text-white/60 italic mt-2">Open: 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
