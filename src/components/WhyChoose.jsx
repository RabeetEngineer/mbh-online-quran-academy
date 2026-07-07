import SectionHeading from './SectionHeading.jsx';

const reasons = [
  'One-to-one live classes',
  'Caring qualified teachers',
  'Flexible timings',
  'Parent progress updates',
  'Safe Islamic learning environment',
  'International student support',
];

export default function WhyChoose() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Why choose MBH"
          title="A caring academy experience parents can trust"
          text="The homepage is designed around confidence, clarity, and gentle learning support for children and families."
          center={false}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason} className="flex items-start gap-3 rounded-2xl border border-gold/20 bg-cream p-5 shadow-soft">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald text-sm font-bold text-white">
                OK
              </span>
              <p className="font-bold text-charcoal">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
