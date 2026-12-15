import React from 'react';

interface AyilyamLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official AYILYAM Tours & Travels emblem using the uploaded circular gold crest
 * paired with editorial wordmark typography.
 */
export const AyilyamLogo: React.FC<AyilyamLogoProps> = ({
  variant = 'dark',
  className = '',
  showText = true,
  size = 'md',
}) => {
  const titleColor = variant === 'light' ? 'text-[#FFFFFF]' : 'text-[#0B2B1C]';
  const subtitleColor = variant === 'light' ? 'text-[#DFC082]' : 'text-[#171A18]/75';

  const emblemSize =
    size === 'lg'
      ? 'h-14 w-14'
      : size === 'sm'
        ? 'h-10 w-10'
        : 'h-12 w-12';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex ${emblemSize} shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/70 bg-[#0B2B1C] p-[2px] shadow-[0_6px_18px_rgba(11,43,28,0.22)]`}
      >
        <img
          src="/images/logo-mark.png"
          alt="AYILYAM Tours & Travels official logo"
          className="h-full w-full rounded-full object-cover"
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-xl sm:text-[1.35rem] font-bold tracking-[0.14em] uppercase transition-colors duration-300 ${titleColor}`}
          >
            AYILYAM
          </span>
          <span
            className={`mt-1 text-[0.65rem] font-manrope font-semibold uppercase tracking-[0.26em] transition-colors duration-300 ${subtitleColor}`}
          >
            Tours &amp; Travels
          </span>
        </div>
      )}
    </div>
  );
};
