import { useState } from 'react';
import {
  Clock,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  Send,
} from 'lucide-react';

export default function Footer() {
  const [waOpen, setWaOpen] = useState(false);
  const [waName, setWaName] = useState('');
  const [waMessage, setWaMessage] = useState(
    'Hi BakeBliss! I would love to order a custom cake for an upcoming celebration.'
  );

  const encodedMessage = encodeURIComponent(
    `${waName ? `Hi, I'm ${waName}. ` : ''}${waMessage}`
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;

  return (
    <footer
      id="contact"
      className="relative border-t border-gold/25 bg-cocoa-dark text-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-cream/10">
                <Sparkles className="h-5 w-5 text-gold-light" />
              </span>
              <div>
                <span className="block font-serif text-2xl font-semibold tracking-tight text-cream">
                  Bake<span className="italic text-gold-light">Bliss</span>
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-cream/65">
                  Artisan Cake Studio
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              Handcrafted celebration cakes, floral wedding tiers, and gourmet cupcakes
              baked fresh every morning with warmth and real ingredients.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
                { label: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
                { label: 'Email', icon: Mail, href: 'mailto:hello@bakebliss.studio' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:border-gold hover:bg-gold/20 hover:text-gold-light"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Signature Menu', href: '#menu' },
                { label: 'Custom Cake Builder', href: '#custom-orders' },
                { label: 'About & Reviews', href: '#about' },
                { label: 'Contact & Pickup', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Address & Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light">
              Visit Our Studio
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>
                  24 Rosewater Lane, 100 Feet Road,
                  <br />
                  Indiranagar, Bengaluru 560038
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>
                  Tue – Sun: 9:30 AM – 9:30 PM
                  <br />
                  Monday: Custom Orders by Appt.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href="tel:+919876543210"
                  className="transition-colors hover:text-gold-light"
                >
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          {/* Interactive WhatsApp Quick-Order */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light">
              Quick Order on WhatsApp
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              Need a same-day celebration cake or have a quick flavor question? Chat
              directly with our cake concierge.
            </p>
            <button
              type="button"
              onClick={() => setWaOpen(true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#112A1C] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#32e072]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quick-Order
            </button>
            <p className="mt-3 text-xs text-cream/55">
              Replies typically within 10 minutes during studio hours.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-7 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} BakeBliss Artisan Cake Studio. All rights reserved.</p>
          <p>Handcrafted with love, buttercream & Belgian chocolate.</p>
        </div>
      </div>

      {/* Interactive WhatsApp Quick-Order Modal */}
      {waOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Quick-Order"
        >
          <div
            className="animate-fadeIn absolute inset-0 bg-cocoa-dark/65 backdrop-blur-sm"
            onClick={() => setWaOpen(false)}
          />
          <div className="animate-fadeUp relative w-full max-w-md rounded-3xl border border-gold/30 bg-cream p-6 text-cocoa shadow-2xl">
            <button
              type="button"
              onClick={() => setWaOpen(false)}
              aria-label="Close WhatsApp composer"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-cocoa hover:bg-blush/60"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/20 text-[#128C4A]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold">WhatsApp Quick-Order</h3>
                <p className="text-xs text-cocoa-muted">Send your craving straight to our studio</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                  Your Name
                </label>
                <input
                  type="text"
                  value={waName}
                  onChange={(e) => setWaName(e.target.value)}
                  placeholder="Riya Mehta"
                  className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                  Order Note
                </label>
                <textarea
                  rows={3}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none"
                />
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setWaOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-semibold text-[#112A1C] transition-colors hover:bg-[#32e072]"
              >
                <Send className="h-4 w-4" />
                Open WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
