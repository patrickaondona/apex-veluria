"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "About Us", href: "/#about-us" },
  { label: "Contact", href: "/#contact" },
];

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const previousBodyOverflow = useRef<string | null>(null);
  const previousBodyPaddingRight = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const body = document.body;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const restoreBodyStyle = () => {
      if (previousBodyOverflow.current !== null) {
        body.style.overflow = previousBodyOverflow.current;
        previousBodyOverflow.current = null;
      }
      if (previousBodyPaddingRight.current !== null) {
        body.style.paddingRight = previousBodyPaddingRight.current;
        previousBodyPaddingRight.current = null;
      }
    };

    if (!isMenuOpen || !isMobile) {
      restoreBodyStyle();
      return;
    }

    if (previousBodyOverflow.current === null) {
      previousBodyOverflow.current = body.style.overflow;
    }
    if (previousBodyPaddingRight.current === null) {
      previousBodyPaddingRight.current = body.style.paddingRight;
    }

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return restoreBodyStyle;
  }, [isMenuOpen]);
  const openMobileMenuModal = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event("open-mobile-menu-modal"));
    setIsMenuOpen(false);
  };

  return (
    <div>
      <div className="fixed flex items-center justify-between w-full h-24 top-0 z-50 bg-background/95 backdrop-blur-md border-b border-white/10 px-6 lg:px-20 py-2">
        <Link href="/" className="flex items-center gap-3">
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
        </Link>

        <nav className="hidden lg:flex items-center gap-4 lg:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium hover:text-accent-gold transition-colors duration-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex lg:hidden items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white transition-all duration-300 hover:border-accent-gold hover:text-accent-gold"
        >
          {isMenuOpen ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
              <path
                d="M6 6l12 12M18 6l-12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={openMobileMenuModal}
          className="hidden lg:flex bg-accent-gold hover:bg-accent-gold-light text-black text-xs font-bold uppercase tracking-widest px-4 lg:px-6 py-3 rounded transition-all duration-500 cursor-pointer"
        >
          Request a Quote
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden min-h-screen ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[78vw] max-w-sm bg-[#101010] shadow-2xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand-logo.jpeg"
                alt="Apex Veluria logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-primary/60 object-cover shadow-[0_0_25px_rgba(212,175,55,0.25)]"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-white">
                  Apex
                </p>
                <p className="font-heading text-base text-accent-gold">Veluria</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-white transition hover:border-accent-gold hover:text-accent-gold"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <path
                  d="M6 6l12 12M18 6l-12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-2 px-6 py-6 text-white">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.2em] text-stone-200 transition hover:border-accent-gold hover:text-white"
              >
                {link.label}
                <span className="text-accent-gold">↗</span>
              </Link>
            ))}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                Ready to start?
              </p>
              <p className="mt-2 text-sm text-white">
                Book a private consultation with our operations team.
              </p>
              <button
                type="button"
                onClick={openMobileMenuModal}
                className="mt-4 w-full bg-accent-gold hover:bg-accent-gold-light text-black text-xs font-bold uppercase tracking-widest px-6 py-3 rounded transition-all duration-500 cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
