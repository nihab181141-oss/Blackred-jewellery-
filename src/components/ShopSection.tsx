import { Heart, Plus } from 'lucide-react';
import {
  type CollectionId,
  type JewelryCategory,
  type JewelryItem,
  JEWELRY_CATALOG,
  formatCurrency,
} from '../data/jewelry';
import { ImageWithFallback } from './ImageWithFallback';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface ShopSectionProps {
  selectedCategory: 'All' | JewelryCategory;
  selectedCollection: 'All' | CollectionId;
  sortBy: SortOption;
  wishlistIds: string[];
  onCategoryChange: (cat: 'All' | JewelryCategory) => void;
  onClearCollection: () => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (item: JewelryItem) => void;
  onAddToCart: (item: JewelryItem) => void;
  onToggleWishlist: (id: string) => void;
}

const CATEGORIES: ('All' | JewelryCategory)[] = [
  'All',
  'Necklaces',
  'Earrings',
  'Rings & Cuffs',
  'Bracelets',
];

const COLLECTION_NAMES: Record<CollectionId, string> = {
  solaris: 'Solaris',
  nocturne: 'Nocturne',
  lumiere: 'Lumière',
};

export function ShopSection({
  selectedCategory,
  selectedCollection,
  sortBy,
  wishlistIds,
  onCategoryChange,
  onClearCollection,
  onSortChange,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: ShopSectionProps) {
  const filteredItems = JEWELRY_CATALOG.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesCol = selectedCollection === 'All' || item.collection === selectedCollection;
    return matchesCat && matchesCol;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="border-t border-white/8 bg-[#0d090a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#f5e4be] uppercase">
            Signature Pieces
          </p>
          <h2
            id="shop-heading"
            className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#f5f1ec]"
          >
            Crafted to Catch Every Light
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#b7aea8]">
            Small-batch fine jewelry cast in 18k recycled gold and set with hand-selected natural
            gemstones.
          </p>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row">
          <div
            role="tablist"
            aria-label="Filter jewelry by category"
            className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`shrink-0 whitespace-nowrap rounded-[2px] px-4 py-2 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isActive
                      ? 'bg-[#f5e4be] font-semibold text-[#110d0c]'
                      : 'border border-white/12 bg-transparent text-[#c7beb7] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Pieces' : category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {selectedCollection !== 'All' && (
              <button
                type="button"
                onClick={onClearCollection}
                className="shrink-0 whitespace-nowrap text-[13px] text-[#f5e4be] underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                {COLLECTION_NAMES[selectedCollection]} · Clear filter
              </button>
            )}

            <label className="flex items-center gap-2.5 text-[13px] text-[#b7aea8]">
              <span className="shrink-0">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="rounded-[2px] border border-white/14 bg-[#171112] px-3 py-2 text-[13px] text-[#f5f1ec] transition-colors hover:border-white/28 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[16px] text-[#c7beb7]">
              No pieces match the selected category and collection.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onClearCollection();
              }}
              className="mt-5 inline-flex items-center rounded-[2px] border border-white/20 px-6 py-2.5 text-[13px] font-medium text-[#f5f1ec] transition-colors hover:border-[#f5e4be] hover:text-[#f5e4be]"
            >
              Show all pieces
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredItems.map((item) => {
              const isSaved = wishlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col border border-white/8 bg-[#151010] transition-colors duration-200 hover:border-white/20"
                >
                  {/* Image Container — uniform 4:3 aspect ratio across all cards */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b221f]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      aria-label={`View details for ${item.name}`}
                      className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        objectPosition={item.imagePosition ?? '50% 50%'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={isSaved ? `Remove ${item.name} from saved pieces` : `Save ${item.name}`}
                      className={`absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-[2px] border backdrop-blur-md transition-colors duration-200 ${
                        isSaved
                          ? 'border-[#f5e4be]/60 bg-[#f5e4be] text-[#110d0c]'
                          : 'border-white/15 bg-[#120d0e]/70 text-[#e8e1db] hover:border-white/35 hover:text-white'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : 'stroke-[1.6]'}`} />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[12px] text-[#9b918b]">
                      <span>{item.collectionLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.code}</span>
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="text-left text-[18px] font-medium tracking-[-0.01em] text-[#f5f1ec] transition-colors hover:text-[#f5e4be]"
                      >
                        {item.name}
                      </button>
                      <span className="shrink-0 text-[16px] font-medium text-[#f5e4be] tabular-nums">
                        {formatCurrency(item.price)}
                      </span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[#a79e98]">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center gap-3 pt-5">
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-[#f5e4be] px-4 py-2.5 text-[13px] font-semibold text-[#110d0c] transition-colors duration-200 hover:bg-[#fbf1d9]"
                      >
                        <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="shrink-0 whitespace-nowrap rounded-[2px] border border-white/16 px-4 py-2.5 text-[13px] font-medium text-[#e5dfd9] transition-colors duration-200 hover:border-white/40 hover:text-white"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
