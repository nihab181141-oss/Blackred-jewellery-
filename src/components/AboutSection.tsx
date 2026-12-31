import { CRAFT_PILLARS, HERO_MEDIA } from '../data/jewelry';
import { ImageWithFallback } from './ImageWithFallback';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export function AboutSection({ onOpenConsultation }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-white/8 bg-[#0d090a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Image */}
          <div className="relative overflow-hidden border border-white/10 bg-[#1a1313] lg:col-span-6">
            <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
              <ImageWithFallback
                src={HERO_MEDIA.atelier}
                alt="Master jeweler workbench illuminated by a warm brass lamp with loose diamonds and royal blue sapphires"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Brand Story & Pillars */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12.5px] font-medium tracking-[0.14em] text-[#f5e4be] uppercase">
              About Luna Atelier
            </p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-balance text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#f5f1ec]"
            >
              Quiet Precision, Built to Outlast Seasons
            </h2>
            <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.68] text-[#b7aea8]">
              Every silhouette begins as a hand-carved wax study under warm bench light. Working
              with solid 18k recycled gold and individually graded natural stones, our goldsmiths
              create fine jewelry engineered to sit effortlessly against skin and carry light for
              decades.
            </p>

            <div className="mt-9 divide-y divide-white/10 border-t border-b border-white/10">
              {CRAFT_PILLARS.map((pillar, index) => (
                <div key={pillar.title} className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4">
                  <div className="text-[13px] font-medium text-[#f5e4be] tabular-nums sm:col-span-1">
                    0{index + 1}.
                  </div>
                  <div className="text-[15px] font-medium text-[#f5f1ec] sm:col-span-4">
                    {pillar.title}
                  </div>
                  <div className="text-[13.5px] leading-[1.55] text-[#a79e98] sm:col-span-7">
                    {pillar.description}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex h-[48px] items-center justify-center rounded-[2px] bg-[#f5e4be] px-7 text-[13.5px] font-semibold text-[#110d0c] transition-colors duration-200 hover:bg-[#fbf1d9]"
              >
                Book Private Viewing
              </button>
              <a
                href="#shop"
                className="inline-flex h-[48px] items-center justify-center rounded-[2px] border border-white/16 px-7 text-[13.5px] font-medium text-[#e5dfd9] transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                Browse Catalog
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
