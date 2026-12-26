import { useEffect } from 'react';
import { Clock, Flame, X } from 'lucide-react';
import { formatINR } from '../data/menuData';
import { MenuItem } from '../types/menu';
import { DietaryMark, DishImage } from './BrandMark';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function DishDetailModal({ item, onClose }: DishDetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close dish details"
        onClick={onClose}
        className="absolute inset-0 bg-black/78 backdrop-blur-sm animate-fade-in cursor-default"
      />

      {/* Read-Only Detail Modal Panel */}
      <div className="relative z-10 w-full sm:max-w-xl max-h-[90svh] sm:max-h-[86vh] flex flex-col bg-[#141417] border border-[#F4EFE6]/12 rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl animate-sheet-up">
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0 bg-[#141417]">
          <span className="w-10 h-1 rounded-full bg-[#F4EFE6]/20" aria-hidden="true" />
        </div>

        {/* Close Icon Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#0D0D0F]/75 backdrop-blur-sm border border-[#F4EFE6]/15 text-[#F4EFE6] hover:bg-[#C9A96E] hover:text-[#0D0D0F] hover:border-[#C9A96E] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          <X className="w-4 h-4 stroke-[2]" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 overscroll-contain">
          {/* Dish Image */}
          <div className="relative aspect-[16/10] w-full bg-[#1C1C21] overflow-hidden">
            <DishImage
              src={item.image}
              alt={item.name}
              objectPosition={item.imagePosition}
              scale={item.imageScale}
              priority
            />
            <div
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141417] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          <div className="px-5 sm:px-7 pt-2 pb-6">
            {/* Unboxed metadata row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#A9A295] mb-2.5">
              <DietaryMark type={item.dietary} showLabel />
              {item.bestseller && (
                <>
                  <span className="text-[#F4EFE6]/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#C9A96E] font-medium">Bestseller</span>
                </>
              )}
              <span className="text-[#F4EFE6]/25" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#C9A96E]/80 stroke-[1.6]" />
                {item.prepTime}
              </span>
              {item.spiceLevel && (
                <>
                  <span className="text-[#F4EFE6]/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#C9A96E]/80 stroke-[1.6]" />
                    {item.spiceLevel}
                  </span>
                </>
              )}
            </div>

            {/* Dish Name & Price */}
            <div className="flex items-start justify-between gap-4 mb-3.5">
              <h2
                id="dish-modal-title"
                className="font-display text-[26px] sm:text-[30px] font-medium leading-[1.16] text-[#F4EFE6]"
              >
                {item.name}
              </h2>
              <div className="text-right shrink-0 pt-0.5">
                <div className="text-[22px] font-semibold text-[#C9A96E] tabular-nums leading-tight">
                  {formatINR(item.price)}
                </div>
                <div className="text-[11px] text-[#8A8478] mt-0.5">before taxes</div>
              </div>
            </div>

            {/* Full Description */}
            <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[#C5BEB1] mb-5">
              {item.fullDescription}
            </p>

            {/* Key Ingredients & Allergens */}
            <div className="pt-4 border-t border-[#F4EFE6]/10 space-y-2.5">
              <div>
                <h3 className="text-[12px] tracking-[0.06em] text-[#C9A96E] font-medium mb-1.5">
                  Key Ingredients
                </h3>
                <p className="text-[13px] sm:text-[14px] leading-[1.6] text-[#B9B1A3]">
                  {item.ingredients.join(' · ')}
                </p>
              </div>

              {item.allergens && (
                <p className="text-[12px] text-[#8A8478]">
                  Contains: {item.allergens}
                </p>
              )}

              {item.servingNote && (
                <p className="text-[12px] text-[#8A8478] italic">{item.servingNote}</p>
              )}
            </div>
          </div>
        </div>

        {/* Simple Close Action Footer */}
        <div className="px-5 sm:px-7 pt-3.5 pb-safe border-t border-[#F4EFE6]/10 bg-[#141417] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 rounded-full border border-[#C9A96E]/55 text-[#F4EFE6] hover:bg-[#C9A96E] hover:text-[#0D0D0F] text-[14px] font-medium tracking-[0.03em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
