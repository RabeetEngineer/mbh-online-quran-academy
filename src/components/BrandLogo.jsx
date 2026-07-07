const logoPath = '/images/mbh-logo.jpeg';

export default function BrandLogo({ compact = false, light = false }) {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="MBH Online Quran Academy home">
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border bg-white shadow-soft ${
          compact ? 'h-11 w-11 border-gold/30 p-1' : 'h-12 w-12 border-gold/40 p-1.5 sm:h-14 sm:w-14'
        }`}
      >
        <img
          src={logoPath}
          alt="MBH Online Quran Academy logo"
          className="logo-image"
          width="56"
          height="56"
        />
      </span>
      <span className="min-w-0">
        <span
          className={`block font-heading text-lg font-bold leading-tight ${
            light ? 'text-white' : 'text-brown'
          } sm:text-xl`}
        >
          MBH Online Quran Academy
        </span>
        {!compact && (
          <span className={`block text-xs font-semibold ${light ? 'text-white/75' : 'text-copper'}`}>
            Caring one-to-one Quran classes
          </span>
        )}
      </span>
    </a>
  );
}
