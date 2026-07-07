const stats = [
  ['100+', 'Satisfied Students'],
  ['Global', 'International Students'],
  ['1:1', 'One-to-One Classes'],
  ['Flexible', 'Timings'],
];

export default function TrustStats() {
  return (
    <section className="bg-white py-6">
      <div className="section-shell grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-gold/20 bg-cream px-5 py-5 text-center shadow-soft">
            <p className="font-heading text-3xl font-bold text-brown">{value}</p>
            <p className="mt-1 text-sm font-semibold text-charcoal/70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
