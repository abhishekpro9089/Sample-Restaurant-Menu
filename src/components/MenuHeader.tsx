import { RESTAURANT_INFO } from '../data/menuData';
import { BrandStar } from './BrandMark';

export function MenuHeader() {
  return (
    <header className="relative bg-[#0D0D0F] pt-9 pb-5 sm:pt-12 sm:pb-7 border-b border-[#F4EFE6]/8">
      {/* Subtle warm radial glow behind the monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(201,169,110,0.09),transparent)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
        {/* Emblem & Brand Name */}
        <div className="inline-flex flex-col items-center">
          <BrandStar className="w-6 h-6 text-[#C9A96E] mb-3" />
          <a
            href="#top"
            className="font-display text-[26px] sm:text-[34px] lg:text-[38px] font-medium tracking-[0.22em] text-[#F4EFE6] leading-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]/60 rounded"
          >
            {RESTAURANT_INFO.name}
          </a>
          <p className="mt-2 text-[12px] sm:text-[13px] tracking-[0.18em] text-[#C9A96E]/90 font-normal">
            {RESTAURANT_INFO.tagline}
          </p>
        </div>

        {/* Fine Hairline Divider */}
        <div className="flex items-center justify-center gap-3 my-5 sm:my-6" aria-hidden="true">
          <span className="h-px w-10 sm:w-14 bg-[#C9A96E]/30" />
          <span className="w-1 h-1 rotate-45 bg-[#C9A96E]/65" />
          <span className="h-px w-10 sm:w-14 bg-[#C9A96E]/30" />
        </div>

        {/* Minimal "Our Menu" Heading & Tax Note */}
        <h1 className="font-display text-[28px] sm:text-[34px] font-normal text-[#F4EFE6] leading-[1.15]">
          Our Menu
        </h1>
        <p className="mt-1.5 text-[12px] sm:text-[13px] text-[#A9A295] tracking-[0.02em]">
          Prices shown are before taxes.
        </p>
      </div>
    </header>
  );
}
