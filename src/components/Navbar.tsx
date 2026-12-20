import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Custom Orders', href: '#custom-orders' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 140;
      for (const link of [...NAV_LINKS].reverse()) {
        const el = document.querySelector(link.href);
        if (el && (el as HTMLElement).offsetTop <= scrollPos) {
          setActiveSection(link.href);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-gold/25 py-3 shadow-soft'
          : 'bg-gradient-to-b from-cocoa/60 via-cocoa/25 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="BakeBliss Home"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
              scrolled
                ? 'border-gold/50 bg-blush/60 text-cocoa'
                : 'border-cream/40 bg-cream/15 text-cream backdrop-blur-sm'
            }`}
          >
            <Sparkles className="h-5 w-5 text-gold transition-transform duration-300 group-hover:rotate-12" />
          </span>
          <div className="leading-none">
            <span
              className={`block font-serif text-2xl font-semibold tracking-tight transition-colors ${
                scrolled ? 'text-cocoa' : 'text-cream'
              }`}
            >
              Bake<span className="italic text-gold">Bliss</span>
            </span>
            <span
              className={`block text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                scrolled ? 'text-cocoa-muted' : 'text-cream/80'
              }`}
            >
              Artisan Cake Studio
            </span>
          </div>
        </a>

        {/* Center Navigation */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  scrolled
                    ? isActive
                      ? 'text-gold-deep'
                      : 'text-cocoa/85 hover:text-gold-deep'
                    : isActive
                    ? 'text-gold-light'
                    : 'text-cream/90 hover:text-gold-light'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-gold transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className={`group relative flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
              scrolled
                ? 'border-gold/40 bg-cream-50 text-cocoa shadow-sm hover:border-gold hover:bg-blush/50'
                : 'border-cream/35 bg-cream/15 text-cream backdrop-blur-md hover:bg-cream/25'
            }`}
          >
            <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition-transform duration-300 ${
                cartCount > 0 ? 'scale-100 bg-gold text-cream' : 'bg-blush text-cocoa'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
              scrolled
                ? 'border-gold/35 bg-cream-50 text-cocoa'
                : 'border-cream/35 bg-cream/15 text-cream backdrop-blur-md'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="animate-fadeIn border-b border-gold/25 bg-cream/95 px-6 pb-6 pt-4 shadow-soft backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                  activeSection === link.href
                    ? 'bg-blush/60 text-cocoa'
                    : 'text-cocoa/85 hover:bg-cream-200'
                }`}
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
