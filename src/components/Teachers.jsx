import SectionHeading from './SectionHeading.jsx';

const teachers = [
  ['Quran Teacher', 'Tajweed and Nazra specialist'],
  ['Hifz Mentor', 'Memorization and revision plans'],
  ['Arabic Instructor', 'Arabic language foundations'],
];

export default function Teachers() {
  return (
    <section id="teachers" className="section-padding bg-white">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Teachers"
          title="Respectful, qualified, and caring instruction"
          text="Teacher cards are structured for real portraits and academy credentials."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {teachers.map(([name, role], index) => (
            <article key={name} className="rounded-3xl border border-gold/20 bg-cream p-5 text-center shadow-soft">
              {/* Replace with real teacher photo. */}
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white text-2xl font-heading font-bold text-emerald shadow-soft">
                T{index + 1}
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-brown">{name}</h3>
              <p className="mt-2 text-sm font-semibold text-charcoal/70">{role}</p>
              <span className="mt-5 inline-flex rounded-full bg-softGreen px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald">
                Teacher of the Month
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
