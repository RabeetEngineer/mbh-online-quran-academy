import BrandLogo from './BrandLogo.jsx';

const badges = ['100+ Students', 'International Students', 'Certified Teachers', 'Structured Progress'];

export default function Hero() {
  return (
    <section id="home" className="relative border-b border-gold/20 bg-cream">
      <div className="absolute inset-0 opacity-50">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-softGreen blur-3xl" />
        <div className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
      </div>

      <div className="section-shell relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
        <div>
          <div className="mb-6 inline-flex rounded-full bg-white/80 p-2 shadow-soft">
            <BrandLogo compact />
          </div>
          <p className="eyebrow">Premium online Quran academy</p>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-tight text-brown sm:text-5xl lg:text-6xl">
            Online Quran Classes for Students Around the World
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-charcoal/75 sm:text-lg">
            Learn Quran online with Tajweed, Hifz, Tarjama, Tafsir, and Arabic Language through caring
            one-to-one classes for students worldwide.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="primary-button" href="#contact">
              Book Free Trial Class
            </a>
            <a className="secondary-button" href="https://wa.me/923404224417">
              Chat on WhatsApp
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map((badge) => (
              <div key={badge} className="rounded-2xl border border-gold/20 bg-white px-4 py-3 text-center shadow-soft">
                <p className="text-sm font-extrabold text-brown">{badge}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="pattern-panel absolute -right-6 -top-6 h-36 w-36 rounded-[2rem] opacity-80" />
          <div className="relative rounded-[2rem] border border-gold/20 bg-white p-4 shadow-premium sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-h-64 rounded-[1.5rem] bg-softGreen p-5">
                {/* Replace with real MBH academy branding/setup image. */}
                <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-emerald/15 bg-white/80 p-5">
                  <span className="w-fit rounded-full bg-emerald px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
                    Live class
                  </span>
                  <div>
                    <div className="mb-4 h-20 rounded-2xl bg-cream" />
                    <p className="font-heading text-2xl font-bold text-brown">Teacher workspace</p>
                    <p className="mt-2 text-sm leading-6 text-charcoal/70">Quran, notes, headset, and caring guidance.</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-[1.5rem] border border-gold/20 bg-cream p-5">
                  {/* Replace with real student learning setup image. */}
                  <p className="text-sm font-bold text-copper">Student learning setup</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <span className="h-16 rounded-2xl bg-white" />
                    <span className="h-16 rounded-2xl bg-white" />
                    <span className="h-16 rounded-2xl bg-white" />
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-gold/20 bg-white p-5 shadow-soft">
                  {/* Replace with real certificate/progress screenshots. */}
                  <p className="text-sm font-bold text-copper">Progress and certificates</p>
                  <div className="mt-4 space-y-3">
                    <span className="block h-3 rounded-full bg-softGreen">
                      <span className="block h-3 w-4/5 rounded-full bg-emerald" />
                    </span>
                    <span className="block h-3 rounded-full bg-softGreen">
                      <span className="block h-3 w-2/3 rounded-full bg-gold" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
