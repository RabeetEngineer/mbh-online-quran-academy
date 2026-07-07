import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';

const faqs = [
  ['How can I book a free trial class?', 'You can tap the WhatsApp or Free Trial button and share the student age, level, and preferred timing.'],
  ['What age groups do you teach?', 'MBH supports children, teens, and adults with one-to-one learning plans.'],
  ['Are classes one-to-one?', 'Yes. Classes are designed as focused one-to-one live sessions.'],
  ['Do you teach international students?', 'Yes. Flexible timings are available for families in different countries and time zones.'],
  ['How will parents track progress?', 'Parents receive updates about attendance, lesson completion, revision, and next learning goals.'],
  ['Do you provide certificates?', 'Yes. Students can receive certificate recognition for course completion and milestones.'],
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding bg-cream">
      <div className="section-shell">
        <SectionHeading eyebrow="FAQ" title="Common questions from parents" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map(([question, answer], index) => (
            <div key={question} className="rounded-2xl border border-gold/20 bg-white shadow-soft">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-brown"
                onClick={() => setActive(active === index ? -1 : index)}
              >
                {question}
                <span className="text-xl text-emerald">{active === index ? '-' : '+'}</span>
              </button>
              {active === index && <p className="px-5 pb-5 leading-7 text-charcoal/70">{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
