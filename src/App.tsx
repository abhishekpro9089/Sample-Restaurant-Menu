import { useCallback, useEffect, useMemo, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from './data/menuData';
import { DietaryFilter, MenuCategoryId, MenuItem } from './types/menu';
import { MenuHeader } from './components/MenuHeader';
import { FilterBar } from './components/FilterBar';
import { MenuCard } from './components/MenuCard';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (dietaryFilter !== 'all' && item.dietary !== dietaryFilter) return false;
      if (query) {
        const categoryLabel =
          MENU_CATEGORIES.find((c) => c.id === item.category)?.label.toLowerCase() ?? '';
        const haystack = [item.name, item.description, categoryLabel, ...item.ingredients]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const groupedSections = useMemo(() => {
    if (selectedCategory !== 'all') {
      const cat = MENU_CATEGORIES.find((c) => c.id === selectedCategory);
      if (!cat || filteredItems.length === 0) return [];
      return [{ category: cat, items: filteredItems }];
    }

    return MENU_CATEGORIES.map((category) => ({
      category,
      items: filteredItems.filter((item) => item.category === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  // Smooth scroll reveal on category headings and cards
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-item');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.03 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [groupedSections]);

  const handleSelectCategory = useCallback((category: MenuCategoryId) => {
    setSelectedCategory(category);
    const controls = document.getElementById('menu-controls');
    if (controls) {
      const top = controls.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top + 40) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }, []);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setDietaryFilter('all');
    setSelectedCategory('all');
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0D0D0F] text-[#F4EFE6] flex flex-col">
      <MenuHeader />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        dietaryFilter={dietaryFilter}
        onDietaryChange={setDietaryFilter}
        resultCount={filteredItems.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-4">
        {groupedSections.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <UtensilsCrossed className="w-9 h-9 text-[#C9A96E]/60 mx-auto mb-3.5 stroke-[1.3]" />
            <h2 className="font-display text-[26px] text-[#F4EFE6] mb-2">
              No matching dishes found
            </h2>
            <p className="text-[14px] text-[#9A9386] mb-6 leading-[1.6]">
              Try clearing your search or switching your dietary preference to view all dishes.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[42px] px-6 rounded-full border border-[#C9A96E]/60 text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0D0D0F] text-[13px] font-medium tracking-[0.03em] transition-colors"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="space-y-12 sm:space-y-16">
            {groupedSections.map(({ category, items }, sectionIdx) => (
              <section
                key={category.id}
                id={`category-${category.id}`}
                aria-labelledby={`heading-${category.id}`}
                className="scroll-mt-36"
              >
                {/* Editorial Category Header */}
                <div className="reveal-item flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 pb-4 mb-6 border-b border-[#F4EFE6]/10">
                  <div>
                    <span className="text-[12px] tracking-[0.12em] text-[#C9A96E]/90 tabular-nums">
                      {String(
                        selectedCategory === 'all'
                          ? MENU_CATEGORIES.findIndex((c) => c.id === category.id) + 1
                          : sectionIdx + 1
                      ).padStart(2, '0')}{' '}
                      · {items.length} {items.length === 1 ? 'selection' : 'selections'}
                    </span>
                    <h2
                      id={`heading-${category.id}`}
                      className="font-display text-[28px] sm:text-[34px] font-normal leading-[1.15] text-[#F4EFE6] mt-0.5"
                    >
                      {category.label}
                    </h2>
                  </div>
                  <p className="text-[13px] sm:text-[14px] text-[#9A9386] max-w-md sm:text-right">
                    {category.subtitle}
                  </p>
                </div>

                {/* Responsive Menu Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
                  {items.map((item) => (
                    <div key={item.id} className="reveal-item h-full">
                      <MenuCard item={item} onSelect={setActiveDish} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Read-Only Dish Details Modal */}
      <DishDetailModal item={activeDish} onClose={() => setActiveDish(null)} />
    </div>
  );
}
