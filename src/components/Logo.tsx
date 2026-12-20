type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className="flex items-center gap-3">
      <img
        src={`${import.meta.env.BASE_URL}image.png`}
        alt="Revan Law Firm seal"
        className={`${compact ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-10 w-10 sm:h-12 sm:w-12'} rounded-full bg-white object-contain transition-transform duration-300 group-hover:scale-105`}
      />
      {!compact && (
        <span className="whitespace-nowrap font-serif text-lg font-semibold tracking-wide text-ink-50 sm:text-xl">
          REVAN <span className="text-gold-400">LAW FIRM</span>
        </span>
      )}
    </span>
  );
}
