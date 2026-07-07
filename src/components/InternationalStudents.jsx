import SectionHeading from './SectionHeading.jsx';

const countries = ['Pakistan', 'United Kingdom', 'United States', 'Canada', 'UAE', 'Saudi Arabia', 'Australia', 'Europe'];

export default function InternationalStudents() {
  return (
    <section className="section-padding bg-cream">
      <div className="section-shell rounded-[2rem] border border-gold/20 bg-white p-6 shadow-premium sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="International students"
            title="Quran classes across time zones"
            text="MBH supports families looking for flexible online Quran learning from different countries."
            center={false}
          />
          <div className="flex flex-wrap gap-3">
            {countries.map((country) => (
              <span key={country} className="rounded-full border border-gold/25 bg-cream px-4 py-3 text-sm font-bold text-brown">
                {country}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
