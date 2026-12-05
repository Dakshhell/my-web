export default function Logo({ onDark = false, compact = false, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5 ${
          compact ? 'h-10 w-10 p-1' : 'h-12 w-12 p-1.5'
        } shadow-[0_8px_20px_-10px_rgba(0,0,0,0.4)]`}
      >
        <img
          src="/images/ca-india-logo.png"
          alt="CA India logo"
          width="600"
          height="600"
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={`truncate font-serif leading-none ${
            compact ? 'text-[17px]' : 'text-[20px]'
          } ${onDark ? 'text-white' : 'text-navy-900'}`}
        >
          Sushant Sharma &amp; Co.
        </span>
        <span
          className={`mt-1 font-sans font-semibold uppercase leading-none tracking-[0.22em] ${
            compact ? 'text-[7.5px]' : 'text-[8.5px]'
          } ${onDark ? 'text-gold-200/85' : 'text-navy-700/65'}`}
        >
          Chartered Accountants
        </span>
      </span>
    </div>
  );
}
