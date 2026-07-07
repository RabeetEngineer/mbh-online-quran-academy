import BrandLogo from './BrandLogo.jsx';

const courses = ['Nazra Quran', 'Hifz', 'Tajweed', 'Tarjama', 'Tafsir', 'Arabic Language'];
const links = ['Home', 'Courses', 'How It Works', 'Teachers', 'Progress', 'Certificates'];

export default function Footer() {
  return (
    <footer className="bg-brown text-white">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
        <div>
          <BrandLogo light />
          <p className="mt-4 max-w-sm leading-7 text-white/75">
            Premium one-to-one online Quran classes with caring teachers and structured progress for families worldwide.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold">Courses</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/75">
            {courses.map((item) => (
              <a key={item} href="#courses" className="hover:text-gold">
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold">Quick links</h3>
          <div className="mt-4 grid gap-2 text-sm text-white/75">
            {links.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`} className="hover:text-gold">
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-white/80">
            <p>WhatsApp: +92 340 4224417</p>
            <p>Email: ayeshahashim212@gmail.com</p>
            <a className="primary-button mt-3 w-full bg-emerald" href="https://wa.me/923404224417">
              WhatsApp CTA
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
        MBH Online Quran Academy
      </div>
    </footer>
  );
}
