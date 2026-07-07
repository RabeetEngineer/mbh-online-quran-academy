export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-brown sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-7 text-charcoal/70">{text}</p>}
    </div>
  );
}
