import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, Gift } from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
}

const FREE_DELIVERY_THRESHOLD = 1999;

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="animate-fadeIn absolute inset-0 bg-cocoa/45 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="animate-slideInRight relative flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gold/25 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-gold-deep" />
            <h2 className="font-serif text-2xl font-semibold text-cocoa">
              Your Cake Box
            </h2>
            <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-cocoa">
              {totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-cocoa transition-colors hover:bg-blush/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="border-b border-cream-300 bg-blush-light/60 px-6 py-3">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-cocoa">
              <Gift className="h-3.5 w-3.5 text-gold-deep" />
              {remainingForFreeDelivery === 0 ? (
                <span>You unlocked <strong>complimentary same-day delivery</strong>!</span>
              ) : (
                <span>
                  Add <strong>{formatCurrency(remainingForFreeDelivery)}</strong> more for free delivery
                </span>
              )}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-300">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold to-gold-deep transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blush/60 text-gold-deep">
                <ShoppingBag className="h-9 w-9" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-cocoa">
                Your box is still empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-cocoa-muted">
                Explore our signature handcrafted cakes or design a bespoke creation for your celebration.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-medium text-cream transition-all hover:bg-cocoa-light"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.cartKey}
                  className="flex gap-4 rounded-2xl border border-gold/20 bg-cream-50 p-3.5 shadow-sm transition-shadow hover:shadow-soft"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-base font-semibold leading-tight text-cocoa">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-gold-deep">
                          {item.size}
                          {item.isCustom ? ' • Custom' : ''}
                        </p>
                        {item.customSummary && (
                          <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-cocoa-muted">
                            {item.customSummary}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="rounded-lg p-1.5 text-cocoa-muted transition-colors hover:bg-blush/60 hover:text-cocoa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-gold/30 bg-cream p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-blush/70"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold text-cocoa">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-blush/70"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-cocoa">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Subtotal & CTA */}
        {items.length > 0 && (
          <div className="border-t border-gold/25 bg-cream-50 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-cocoa-muted">
                <span>Subtotal</span>
                <span className="font-medium text-cocoa">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-cocoa-muted">
                <span>Delivery</span>
                <span className="font-medium text-cocoa">
                  {remainingForFreeDelivery === 0 ? (
                    <span className="text-gold-deep">Free</span>
                  ) : (
                    formatCurrency(120)
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-cream-300 pt-2.5 text-base font-bold text-cocoa">
                <span>Estimated Total</span>
                <span className="font-serif text-xl">
                  {formatCurrency(subtotal + (remainingForFreeDelivery === 0 ? 0 : 120))}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-cocoa py-3.5 text-sm font-semibold text-cream shadow-soft transition-all hover:bg-cocoa-light hover:shadow-card"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
