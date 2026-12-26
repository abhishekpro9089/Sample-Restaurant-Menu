import { ChevronRight } from 'lucide-react';
import { formatINR } from '../data/menuData';
import { MenuItem } from '../types/menu';
import { DietaryMark, DishImage } from './BrandMark';

interface MenuCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

export function MenuCard({ item, onSelect }: MenuCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`View details for ${item.name}, ${formatINR(item.price)}`}
      className="group h-full w-full text-left flex flex-col bg-[#141417] border border-[#F4EFE6]/8 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#C9A96E]/40 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
    >
      {/* Dish Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1C21]">
        <DishImage
          src={item.image}
          alt={item.name}
          objectPosition={item.imagePosition}
          scale={item.imageScale}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#141417]/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 w-full p-4 sm:p-5">
        {/* Quiet unboxed metadata line: Veg/Non-Veg indicator & optional Bestseller */}
        <div className="flex items-center justify-between gap-2 mb-2.5 min-h-[18px]">
          <div className="flex items-center gap-2 text-[12px]">
            <DietaryMark type={item.dietary} />
            <span className="text-[#9A9386]">
              {item.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
            </span>
            {item.bestseller && (
              <>
                <span className="text-[#F4EFE6]/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#C9A96E] font-medium tracking-[0.02em]">
                  Bestseller
                </span>
              </>
            )}
          </div>
          <span className="text-[12px] text-[#7D776C] tabular-nums shrink-0">
            {item.prepTime}
          </span>
        </div>

        {/* Dish Title */}
        <h3 className="font-display text-[21px] sm:text-[22px] font-medium leading-[1.24] text-[#F4EFE6] group-hover:text-[#D8BA82] transition-colors">
          {item.name}
        </h3>

        {/* Short Description */}
        <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.58] text-[#A9A295] line-clamp-2 mb-5">
          {item.description}
        </p>

        {/* Bottom Price Baseline (Pure display — no ordering actions) */}
        <div className="mt-auto pt-3.5 border-t border-[#F4EFE6]/8 flex items-center justify-between gap-3 w-full">
          <span className="text-[18px] font-semibold text-[#C9A96E] tabular-nums tracking-[0.01em]">
            {formatINR(item.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] text-[#A9A295] group-hover:text-[#F4EFE6] transition-colors whitespace-nowrap">
            <span>View details</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
