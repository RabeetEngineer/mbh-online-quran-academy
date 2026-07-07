import SectionHeading from './SectionHeading.jsx';

const steps = [
  ['01', 'Contact on WhatsApp', 'Share the student age, timezone, and learning goal.'],
  ['02', 'Book Free Trial Class', 'Meet the teacher and experience the class style.'],
  ['03', 'Start One-to-One Learning', 'Begin a personalized schedule with live lessons.'],
  ['04', 'Track Student Progress', 'Receive updates on attendance, lessons, and improvement.'],
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-cream">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How it works"
          title="Start online Quran learning in four simple steps"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <article key={title} className="rounded-3xl border border-gold/20 bg-white p-6 shadow-soft">
              <p className="font-heading text-4xl font-bold text-gold">{number}</p>
              <h3 className="mt-4 text-lg font-extrabold text-brown">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-charcoal/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
