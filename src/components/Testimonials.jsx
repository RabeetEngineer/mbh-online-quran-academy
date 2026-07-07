import SectionHeading from './SectionHeading.jsx';

const testimonials = [
  ['Parent from UK', 'The teacher is patient, punctual, and keeps us updated after lessons.'],
  ['Parent from USA', 'My child feels comfortable in one-to-one Quran classes and has improved recitation.'],
  ['Parent from UAE', 'Flexible timing and regular progress updates make online learning easy for our family.'],
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Parent-friendly feedback"
          text="Warm WhatsApp-style feedback cards for international families."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map(([name, quote]) => (
            <article key={name} className="rounded-3xl border border-emerald/15 bg-softGreen p-5 shadow-soft">
              <div className="rounded-3xl bg-white p-5">
                <p className="leading-7 text-charcoal/75">"{quote}"</p>
                <p className="mt-5 font-bold text-emerald">{name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
