import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, type CollectionId } from '../data/jewelry';
import { ImageWithFallback } from './ImageWithFallback';

interface CollectionsSectionProps {
  onBrowseCollection: (id: CollectionId) => void;
}

export function CollectionsSection({ onBrowseCollection }: CollectionsSectionProps) {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="border-t border-white/8 bg-[#120d0e] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#f5e4be] uppercase">
            Curated Worlds
          </p>
          <h2
            id="collections-heading"
            className="font-display mt-3 text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#f5f1ec]"
          >
            Three Expressions of Radiance
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onBrowseCollection(col.id)}
              className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden border border-white/10 bg-[#241c1a] text-left transition-colors duration-200 hover:border-[#f5e4be]/40 focus-visible:outline-2 focus-visible:outline-offset-2 sm:aspect-[3/4]"
            >
              <ImageWithFallback
                src={col.image}
                alt={`${col.title} jewelry collection`}
                objectPosition={col.imagePosition ?? '50% 50%'}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0d090a]/95 via-[#0d090a]/42 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[12px] text-[#f5e4be]">
                  <span>{col.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{col.pieceCount} pieces</span>
                </div>

                <h3 className="font-display mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[#f5f1ec]">
                  {col.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.55] text-[#c7beb7]">{col.description}</p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#f5e4be] transition-transform duration-200 group-hover:translate-x-1">
                  Explore {col.title}
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
