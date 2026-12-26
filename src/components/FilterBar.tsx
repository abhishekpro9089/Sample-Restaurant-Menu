import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import { DietaryFilter, MenuCategoryId } from '../types/menu';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: MenuCategoryId;
  onSelectCategory: (cat: MenuCategoryId) => void;
  dietaryFilter: DietaryFilter;
  onDietaryChange: (diet: DietaryFilter) => void;
  resultCount: number;
}

const DIETARY_OPTIONS: { id: DietaryFilter; label: string; dotClass?: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg', dotClass: 'bg-[#54A476]' },
  { id: 'non-veg', label: 'Non-Veg', dotClass: 'bg-[#C65858]' },
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  dietaryFilter,
  onDietaryChange,
  resultCount,
}: FilterBarProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeBtnRef.current && railRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [selectedCategory]);

  const allTabs: { id: MenuCategoryId; label: string }[] = [
    { id: 'all', label: 'All' },
    ...MENU_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <nav
      id="menu-controls"
      aria-label="Menu search and filters"
      className="sticky top-0 z-30 bg-[#0D0D0F]/95 backdrop-blur-md border-b border-[#F4EFE6]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2.5 sm:pt-3.5">
        {/* Search & Dietary Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3.5 mb-1.5 sm:mb-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-[#A9A295] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none stroke-[1.7]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dishes or ingredients..."
              aria-label="Search menu dishes"
              className="w-full h-10 pl-10 pr-10 rounded-full bg-[#16161A] border border-[#F4EFE6]/12 text-[14px] text-[#F4EFE6] placeholder:text-[#7E786D] focus:outline-none focus:border-[#C9A96E]/70 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="w-8 h-8 rounded-full flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-[#A9A295] hover:text-[#F4EFE6] hover:bg-[#F4EFE6]/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dietary Filter Segmented Control */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <div
              role="group"
              aria-label="Filter by dietary preference"
              className="inline-flex items-center p-0.5 rounded-full bg-[#16161A] border border-[#F4EFE6]/12"
            >
              {DIETARY_OPTIONS.map((opt) => {
                const isActive = dietaryFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onDietaryChange(opt.id)}
                    className={`min-h-[30px] px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                      isActive
                        ? 'bg-[#C9A96E] text-[#0D0D0F]'
                        : 'text-[#BDB5A7] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {opt.dotClass && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isActive && opt.id === 'veg'
                            ? 'bg-[#1D5B37]'
                            : isActive && opt.id === 'non-veg'
                              ? 'bg-[#7A2020]'
                              : opt.dotClass
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-[12px] text-[#8F897D] tabular-nums whitespace-nowrap">
              {resultCount} {resultCount === 1 ? 'dish' : 'dishes'}
            </span>
          </div>
        </div>

        {/* Horizontal Scrollable Category Navigation Rail */}
        <div
          ref={railRef}
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 snap-x"
        >
          {allTabs.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                ref={isActive ? activeBtnRef : null}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative min-h-[38px] pb-2 pt-0.5 text-[13px] sm:text-[14px] tracking-[0.02em] whitespace-nowrap shrink-0 snap-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] rounded ${
                  isActive
                    ? 'text-[#C9A96E] font-medium'
                    : 'text-[#A9A295] hover:text-[#F4EFE6]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C9A96E] transition-transform duration-300 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
