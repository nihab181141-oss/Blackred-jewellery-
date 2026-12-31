import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', href: '#shop' },
  { label: 'Collections', href: '#collections' },
  { label: 'About Us', href: '#about' },
];

export function Header({
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenCart,
  onOpenAccount,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0d090a]/88 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0d090a]/65 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12 lg:px-16">
        {/* Left Navigation — Matches reference screenshot clean text links */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/12 bg-[#2c2525]/70 text-[#f5f1ec] backdrop-blur-md transition-colors hover:bg-[#3d3331]/85 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap py-1 text-[14.5px] font-normal tracking-[0.01em] text-[#d6cfc9] transition-colors duration-200 hover:text-white"
              >
                {link.label}
                <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-[#f5e4be] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Subtle mobile brand anchor for spatial orientation */}
          <a
            href="#top"
            className="font-display shrink-0 whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-[#f5f1ec] md:hidden"
          >
            Luna Atelier
          </a>
        </div>

        {/* Right Utility Icons — Exact 3 square translucent dark-glass buttons */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search jewelry"
            className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/12 bg-[#2c2525]/68 text-[#f0ebe6] backdrop-blur-md transition-colors duration-200 hover:border-white/25 hover:bg-[#3f3532]/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Search className="h-[17px] w-[17px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/12 bg-[#2c2525]/68 text-[#f0ebe6] backdrop-blur-md transition-colors duration-200 hover:border-white/25 hover:bg-[#3f3532]/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ShoppingBag className="h-[17px] w-[17px] stroke-[1.6]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[2px] bg-[#f5e4be] px-1 text-[10px] font-bold text-[#0e0a09] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label={`Open account and saved pieces${wishlistCount > 0 ? `, ${wishlistCount} saved` : ''}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/12 bg-[#2c2525]/68 text-[#f0ebe6] backdrop-blur-md transition-colors duration-200 hover:border-white/25 hover:bg-[#3f3532]/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <User className="h-[17px] w-[17px] stroke-[1.6]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-[#f5e4be]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-[#120d0e]/96 backdrop-blur-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/8 py-3.5 text-[15px] text-[#e5dfd9] transition-colors last:border-b-0 hover:text-[#f5e4be]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
