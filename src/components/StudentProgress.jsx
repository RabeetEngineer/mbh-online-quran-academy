import SectionHeading from './SectionHeading.jsx';

const progress = [
  ['Lesson completion', '82%', 'w-[82%]', 'bg-emerald'],
  ['Attendance', '94%', 'w-[94%]', 'bg-gold'],
  ['Revision consistency', '76%', 'w-[76%]', 'bg-copper'],
];

export default function StudentProgress() {
  return (
    <section id="progress" className="section-padding bg-white">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Student progress"
          title="Clear updates for parents after every learning milestone"
          text="A simple dashboard-style experience keeps attendance, lesson completion, and revision visible."
          center={false}
        />
        <div className="rounded-[2rem] border border-gold/20 bg-cream p-5 shadow-premium sm:p-7">
          {/* Replace with real student progress screenshots when available. */}
          <div className="rounded-3xl bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-3 border-b border-gold/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-copper">Parent update</p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-brown">Weekly learning report</h3>
              </div>
              <span className="w-fit rounded-full bg-softGreen px-4 py-2 text-sm font-bold text-emerald">On Track</span>
            </div>
            <div className="mt-6 space-y-5">
              {progress.map(([label, value, width, color]) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-sm font-bold">
                    <span>{label}</span>
                    <span className="text-emerald">{value}</span>
                  </div>
                  <div className="h-3 rounded-full bg-softGreen">
                    <div className={`h-3 rounded-full ${width} ${color}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['New Surah practice', 'Tajweed note sent', 'Next class scheduled'].map((item) => (
                <div key={item} className="rounded-2xl bg-cream p-4 text-sm font-bold text-charcoal/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
