import { type FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
}

export function Footer({ onOpenConsultation }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-white/10 bg-[#0b0708] text-[#b7aea8]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="font-display text-[22px] font-semibold tracking-[-0.03em] text-[#f5f1ec]"
            >
              Luna Atelier
            </a>
            <p className="mt-3 max-w-[300px] text-[14px] leading-[1.6] text-[#9c928c]">
              Handcrafted fine jewelry designed to capture light, elegance, and the moments that
              matter most.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-[12.5px] font-medium tracking-[0.08em] text-[#f5f1ec] uppercase">
              Maison
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#shop" className="transition-colors hover:text-[#f5e4be]">
                  Shop
                </a>
              </li>
              <li>
                <a href="#collections" className="transition-colors hover:text-[#f5e4be]">
                  Collections
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#f5e4be]">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Client Services Column */}
          <div className="md:col-span-2">
            <h3 className="text-[12.5px] font-medium tracking-[0.08em] text-[#f5f1ec] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="text-left transition-colors hover:text-[#f5e4be]"
                >
                  Private Viewing
                </button>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#f5e4be]">
                  Lifetime Care
                </a>
              </li>
              <li>
                <a href="#shop" className="transition-colors hover:text-[#f5e4be]">
                  Insured Delivery
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h3 className="text-[12.5px] font-medium tracking-[0.08em] text-[#f5f1ec] uppercase">
              Private Dispatch
            </h3>
            <p className="mt-4 text-[13.5px] leading-[1.55] text-[#9c928c]">
              Receive quiet notices when new numbered editions leave the bench.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 text-[13.5px] text-[#f5e4be]">
                <Check className="h-4 w-4 shrink-0" />
                <span>You are on the private dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 min-w-0 flex-1 rounded-[2px] border border-white/14 bg-[#151011] px-3.5 text-[13.5px] text-[#f5f1ec] placeholder:text-[#6f6762] focus:border-[#f5e4be]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] bg-[#f5e4be] text-[#110d0c] transition-colors hover:bg-[#fbf1d9]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Required Floraxen Labs Attribution */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-[13px] text-[#8f8680] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Luna Atelier. All rights reserved.</p>
          <p>
            <a
              href="https://floraxen-labs.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c8bfb8] transition-colors hover:text-[#f5e4be] hover:underline hover:underline-offset-4"
            >
              Made by Floraxen Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
