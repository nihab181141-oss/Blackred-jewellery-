import { useState } from 'react';
import {
  HERO_MEDIA,
  HERO_TABS,
  JEWELRY_CATALOG,
  type HeroTabKey,
  type JewelryItem,
  formatCurrency,
} from '../data/jewelry';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onSelectProduct: (item: JewelryItem) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<HeroTabKey>('new');

  const currentTab = HERO_TABS.find((tab) => tab.key === activeTab) ?? HERO_TABS[0];
  const featuredItems = currentTab.productIds
    .map((id) => JEWELRY_CATALOG.find((item) => item.id === id))
    .filter((item): item is JewelryItem => Boolean(item));

  return (
    <section
      id="top"
      aria-label="Featured fine jewelry"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0d090a]"
    >
      {/* Full-bleed dark studio campaign photograph */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <ImageWithFallback
          src={HERO_MEDIA.background}
          alt="Sculptural jewelry bust illuminated in warm rose and champagne light wearing a layered gold and diamond necklace"
          loading="eager"
          objectPosition="52% 40%"
          className="h-full w-full object-cover"
        />
        {/* Subtle left scrim for crisp headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d090a]/82 via-[#0d090a]/28 to-[#0d090a]/45"
        />
        {/* Subtle top & bottom edge blending */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0d090a]/55 via-transparent to-[#0d090a]/75"
        />
      </div>

      {/* Main Hero Grid matching the exact screenshot proportions */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-12 px-5 pt-28 pb-10 sm:px-8 md:px-12 lg:flex-row lg:items-end lg:gap-10 lg:px-16 lg:pt-32 lg:pb-12">
        {/* Left Column — Headline, supporting copy, sharp champagne CTA */}
        <div className="max-w-[520px] pt-4 lg:self-start lg:pt-[8vh]">
          <h1
            className="font-display text-balance text-[clamp(3.15rem,6.4vw,5.45rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#f5f1ec]"
          >
            Wear Your
            <br />
            Radiance
          </h1>

          <p className="mt-5 max-w-[335px] text-[15px] leading-[1.48] font-normal text-[#c8bfb8] sm:mt-6 sm:text-[16.5px]">
            Handcrafted Fine Jewelry Designed To Capture Light, Elegance, And The Moments That
            Matter Most.
          </p>

          <div className="mt-7 sm:mt-9">
            <a
              href="#shop"
              className="inline-flex h-[52px] min-w-[205px] items-center justify-center rounded-[2px] bg-[#f5e4be] px-8 text-[13.5px] font-semibold tracking-[0.01em] text-[#110d0c] transition-colors duration-200 hover:bg-[#fbf1d9] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Explore Collection
            </a>
          </div>
        </div>

        {/* Right Column — Interactive tab strip + 2 stacked translucent jewelry cards */}
        <div className="flex w-full flex-col items-stretch lg:w-[336px] lg:shrink-0 lg:items-end xl:w-[348px]">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Featured collection tabs"
            className="mb-3 flex flex-wrap items-center gap-2 sm:flex-nowrap lg:justify-end"
          >
            {HERO_TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`shrink-0 whitespace-nowrap rounded-[2px] border-b-2 px-3 py-1.5 text-[12.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3.5 sm:text-[13px] ${
                    isActive
                      ? 'border-[#f5e4be] bg-[#463b36]/75 font-medium text-white backdrop-blur-md'
                      : 'border-transparent bg-[#27201f]/65 font-normal text-[#bfb6ae] backdrop-blur-md hover:bg-[#362c29]/80 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 2 Stacked Frosted Espresso-Bronze Showcase Cards (side-by-side on tablets) */}
          <div
            role="tabpanel"
            aria-label={currentTab.label}
            className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {featuredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="group relative flex h-[218px] w-full flex-col justify-between overflow-hidden rounded-[2px] border border-white/10 bg-[#362c28]/68 p-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f5e4be]/35 hover:bg-[#3f332e]/78 focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-[224px] sm:p-5"
              >
                {/* Top-left Name & Price */}
                <div className="relative z-10 max-w-[68%]">
                  <h2 className="truncate text-[17px] font-normal tracking-[-0.01em] text-[#c7bdb5] transition-colors group-hover:text-white sm:text-[18.5px]">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-[19px] font-medium tracking-[-0.01em] text-[#f7f3ee] tabular-nums sm:text-[21px]">
                    {formatCurrency(item.price)}
                  </p>
                </div>

                {/* Centered-Right Product Image */}
                <div className="pointer-events-none absolute right-5 bottom-8 flex h-[126px] w-[126px] items-center justify-center sm:right-7 sm:bottom-9 sm:h-[136px] sm:w-[136px]">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    loading="eager"
                    objectPosition={item.imagePosition ?? '50% 50%'}
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                      item.useHeroCutoutMask
                        ? 'hero-product-mask object-contain'
                        : 'rounded-[2px] object-cover opacity-95'
                    }`}
                  />
                </div>

                {/* Bottom-Right Product Code Label matching reference screenshot */}
                <div className="relative z-10 flex justify-end">
                  <span className="inline-block rounded-[1px] bg-white/14 px-2.5 py-1 text-[11px] font-normal tracking-[0.015em] text-[#f2ede8] tabular-nums backdrop-blur-sm">
                    Product Code : {item.code}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
