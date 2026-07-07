import SectionHeading from './SectionHeading.jsx';

const certificates = ['Nazra Completion', 'Tajweed Achievement', 'Hifz Milestone'];

export default function Certificates() {
  return (
    <section id="certificates" className="section-padding bg-cream">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certificates"
          title="Elegant recognition for student milestones"
          text="Certificate previews are ready for real academy certificate artwork when available."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {certificates.map((name) => (
            <article key={name} className="rounded-3xl border-2 border-gold bg-white p-5 shadow-soft">
              {/* Replace with real certificate image. */}
              <div className="rounded-2xl border border-gold/50 bg-cream p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-copper">Certificate of</p>
                <h3 className="mt-5 font-heading text-3xl font-bold text-brown">{name}</h3>
                <div className="mx-auto mt-6 h-16 w-16 rounded-full border-4 border-gold/60 bg-white" />
                <p className="mt-5 text-sm font-semibold text-charcoal/65">MBH Online Quran Academy</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
