import { Clock, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { BrandStar } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0C] border-t border-[#F4EFE6]/10 mt-16 sm:mt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14">
        {/* Prominent Exact Tax Disclaimer */}
        <div className="mb-12 px-5 sm:px-7 py-5 sm:py-6 rounded-2xl bg-[#141417] border border-[#C9A96E]/28 text-center">
          <p className="text-[13px] sm:text-[14px] leading-[1.65] text-[#E6DEC8] max-w-3xl mx-auto">
            All prices are listed in INR (₹) and are exclusive of applicable taxes. Taxes will be
            charged extra as per applicable government regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F4EFE6]/8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 text-[#C9A96E] mb-2.5">
              <BrandStar className="w-5 h-5 shrink-0" />
              <span className="font-display text-[20px] tracking-[0.2em] text-[#F4EFE6]">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-[12px] tracking-[0.14em] text-[#C9A96E]/85 mb-3">
              {RESTAURANT_INFO.tagline}
            </p>
            <p className="text-[13px] leading-[1.65] text-[#8F897D] max-w-sm">
              {RESTAURANT_INFO.cuisine}. Kindly inform your server of any dietary preferences or
              allergies.
            </p>
          </div>

          {/* Visit & Hours */}
          <div className="md:col-span-4 space-y-3 text-[13px] sm:text-[14px] text-[#B9B1A3]">
            <h2 className="font-display text-[17px] tracking-[0.04em] text-[#F4EFE6] mb-1.5">
              Dining Room
            </h2>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5 stroke-[1.6]" />
              <span>{RESTAURANT_INFO.hours}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5 stroke-[1.6]" />
              <span>{RESTAURANT_INFO.location}</span>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3 text-[13px] sm:text-[14px] text-[#B9B1A3]">
            <h2 className="font-display text-[17px] tracking-[0.04em] text-[#F4EFE6] mb-1.5">
              Reservations & Inquiries
            </h2>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C9A96E] shrink-0 stroke-[1.6]" />
              <span className="tabular-nums">{RESTAURANT_INFO.phone}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#6E685E]">
          <span>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </span>
          <span>Digital Menu</span>
        </div>
      </div>
    </footer>
  );
}
