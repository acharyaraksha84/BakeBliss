import { useState } from 'react';
import { Check, Leaf, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { SIGNATURE_CAKES } from '../data/bakeryData';
import { CakeCategory, CakeItem } from '../types';
import { formatCurrency } from '../utils/format';

const CATEGORIES: CakeCategory[] = ['All', 'Birthday', 'Wedding', 'Cupcakes', 'Eggless'];

interface SignatureMenuProps {
  onAddToCart: (cake: CakeItem, sizeLabel: string, unitPrice: number) => void;
}

export default function SignatureMenu({ onAddToCart }: SignatureMenuProps) {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    SIGNATURE_CAKES.forEach((cake) => {
      initial[cake.id] = 0;
    });
    return initial;
  });
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const filteredCakes =
    activeCategory === 'All'
      ? SIGNATURE_CAKES
      : SIGNATURE_CAKES.filter((cake) => cake.categories.includes(activeCategory));

  const handleAdd = (cake: CakeItem) => {
    const idx = selectedSizes[cake.id] ?? 0;
    const size = cake.sizes[idx];
    const computedPrice = Math.round(cake.basePrice * size.multiplier);
    onAddToCart(cake, size.label, computedPrice);
    setAddedKey(`${cake.id}-${size.label}`);
    window.setTimeout(() => setAddedKey(null), 1100);
  };

  return (
    <section id="menu" className="relative bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
            <Sparkles className="h-3.5 w-3.5" />
            Our Signature Menu
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-cocoa sm:text-4xl lg:text-5xl">
            Crafted Fresh to Order
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
            Every sponge is baked in small batches using farm butter, real fruit compotes,
            and single-origin chocolate. Select a size to update pricing instantly.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter cakes by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'border-cocoa bg-cocoa text-cream shadow-soft'
                    : 'border-gold/30 bg-cream-50 text-cocoa hover:border-gold hover:bg-blush/50'
                }`}
              >
                {category === 'Eggless' && (
                  <Leaf className="mr-1.5 inline h-3.5 w-3.5 text-gold-deep" />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Cake Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCakes.map((cake) => {
            const activeSizeIdx = selectedSizes[cake.id] ?? 0;
            const activeSize = cake.sizes[activeSizeIdx];
            const dynamicPrice = Math.round(cake.basePrice * activeSize.multiplier);
            const isJustAdded = addedKey === `${cake.id}-${activeSize.label}`;

            return (
              <article
                key={cake.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-gold/20 bg-cream-50 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {cake.badge && (
                      <span className="rounded-full bg-cocoa/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-cream backdrop-blur-sm">
                        {cake.badge}
                      </span>
                    )}
                    {cake.isEggless && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-cream/60 bg-blush/95 px-2.5 py-1 text-[11px] font-semibold text-cocoa backdrop-blur-sm">
                        <Leaf className="h-3 w-3 text-cocoa" />
                        Eggless
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-cocoa">
                      {cake.name}
                    </h3>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cocoa-muted">
                    {cake.description}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-cocoa-muted">
                      <span>Select Size</span>
                      <span className="text-gold-deep">{activeSize.servings}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {cake.sizes.map((size, idx) => {
                        const selected = activeSizeIdx === idx;
                        return (
                          <button
                            key={size.label}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [cake.id]: idx }))
                            }
                            className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-all ${
                              selected
                                ? 'border-gold bg-blush/70 text-cocoa shadow-sm'
                                : 'border-cream-300 bg-cream text-cocoa-muted hover:border-gold/50 hover:text-cocoa'
                            }`}
                          >
                            {size.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-end justify-between border-t border-cream-300/80 pt-5">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-cocoa-muted">
                          {activeSizeIdx === 0 ? 'Starting from' : `${activeSize.label} price`}
                        </span>
                        <span className="font-serif text-2xl font-bold text-cocoa">
                          {formatCurrency(dynamicPrice)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(cake)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                          isJustAdded
                            ? 'bg-gold text-cocoa-dark shadow-glow'
                            : 'bg-cocoa text-cream hover:bg-cocoa-light'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="h-4 w-4" />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4" />
                            <span>Add to Cart</span>
                            <Plus className="hidden h-3.5 w-3.5 sm:inline" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
