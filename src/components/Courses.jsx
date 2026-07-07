import SectionHeading from './SectionHeading.jsx';

const courses = [
  ['NQ', 'Nazra Quran', 'Build fluent Quran recitation with gentle daily practice.'],
  ['HF', 'Memorization / Hifz', 'Structured memorization plans with revision support.'],
  ['TJ', 'Tajweed', 'Learn correct pronunciation, rules, and confident recitation.'],
  ['TR', 'Tarjama', 'Understand Quran meanings with clear translation lessons.'],
  ['TF', 'Tafsir', 'Study selected explanations with age-appropriate guidance.'],
  ['AR', 'Arabic Language', 'Learn Arabic foundations for Quran understanding.'],
];

export default function Courses() {
  return (
    <section id="courses" className="section-padding bg-cream">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Courses"
          title="Quran learning programs for every stage"
          text="Choose a focused course or combine programs into a personalized one-to-one plan."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(([icon, title, text]) => (
            <article key={title} className="rounded-3xl border border-gold/20 bg-white p-6 shadow-soft transition hover:-translate-y-1">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-softGreen text-sm font-extrabold text-emerald">
                {icon}
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-brown">{title}</h3>
              <p className="mt-3 leading-7 text-charcoal/70">{text}</p>
              <span className="mt-5 inline-flex text-sm font-bold text-emerald">Learn More</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
