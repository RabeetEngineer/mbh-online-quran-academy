import { useState } from 'react';
import BrandLogo from './BrandLogo.jsx';

const navItems = ['Home', 'Courses', 'How It Works', 'Teachers', 'Progress', 'Certificates', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-cream/95 backdrop-blur">
      <div className="bg-brown px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
        Online Quran Classes for International Students
      </div>
      <nav className="section-shell flex min-h-[76px] items-center justify-between gap-4 py-3" aria-label="Primary">
        <BrandLogo compact />

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
              className="text-sm font-bold text-charcoal/80 transition hover:text-emerald"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="secondary-button px-5" href="https://wa.me/923404224417">
            WhatsApp
          </a>
          <a className="primary-button px-5" href="#contact">
            Free Trial
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-white text-brown shadow-soft lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-2xl leading-none">{open ? 'x' : '='}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/20 bg-white lg:hidden">
          <div className="section-shell grid gap-2 py-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
                className="rounded-xl px-3 py-3 text-sm font-bold text-charcoal hover:bg-softGreen"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            ))}
            <a className="primary-button mt-2 w-full" href="#contact" onClick={() => setOpen(false)}>
              Book Free Trial Class
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
