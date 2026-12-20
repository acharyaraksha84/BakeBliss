import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Store,
  Truck,
  X,
  CalendarDays,
  CreditCard,
} from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency, generateOrderId, getTodayISO } from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: () => void;
}

export default function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(getTodayISO());
  const [slot, setSlot] = useState('4:00 PM – 7:00 PM');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = fulfillment === 'delivery' && subtotal < 1999 ? 120 : 0;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const orderId = generateOrderId();
    setConfirmedOrderId(orderId);
    onOrderConfirmed();
  };

  const handleResetAndClose = () => {
    setConfirmedOrderId(null);
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div
        className="animate-fadeIn absolute inset-0 bg-cocoa/55 backdrop-blur-sm"
        onClick={handleResetAndClose}
      />

      <div className="animate-fadeUp relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/30 bg-cream p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close checkout modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-cocoa transition-colors hover:bg-blush/60"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedOrderId ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blush/70 text-gold-deep">
              <CheckCircle2 className="h-11 w-11" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
              Order Received (Mock Checkout)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa">
              Sweet News, {name || 'Friend'}!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-cocoa-muted">
              Your BakeBliss order <strong className="text-cocoa">{confirmedOrderId}</strong> is confirmed
              for <strong>{fulfillment === 'delivery' ? 'hand delivery' : 'boutique pickup'}</strong> on{' '}
              <strong>{date}</strong> ({slot}).
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-gold/25 bg-cream-50 p-4 text-left text-xs text-cocoa-muted">
              <div className="flex items-center justify-between py-1">
                <span>Fulfillment</span>
                <span className="font-semibold capitalize text-cocoa">{fulfillment}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>Payment Preference</span>
                <span className="font-semibold uppercase text-cocoa">{paymentMethod}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-cream-300 pt-2 text-sm font-bold text-cocoa">
                <span>Total Amount</span>
                <span className="font-serif text-lg">{formatCurrency(total)}</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-cocoa-muted">
              No real payment was charged. This is a preview checkout experience.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-7 rounded-full bg-cocoa px-8 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cocoa-light"
            >
              Back to BakeBliss
            </button>
          </div>
        ) : (
          <>
            <div className="pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                Express Checkout
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-cocoa">
                Complete Your Sweet Order
              </h2>
            </div>

            {/* Delivery / Pickup Toggle */}
            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-cream-200 p-1.5">
              <button
                type="button"
                onClick={() => setFulfillment('delivery')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all ${
                  fulfillment === 'delivery'
                    ? 'bg-cream-50 text-cocoa shadow-sm'
                    : 'text-cocoa-muted hover:text-cocoa'
                }`}
              >
                <Truck className="h-4 w-4 text-gold-deep" />
                Home Delivery
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all ${
                  fulfillment === 'pickup'
                    ? 'bg-cream-50 text-cocoa shadow-sm'
                    : 'text-cocoa-muted hover:text-cocoa'
                }`}
              >
                <Store className="h-4 w-4 text-gold-deep" />
                Boutique Pickup
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                />
              </div>

              {fulfillment === 'delivery' ? (
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                    <MapPin className="h-3.5 w-3.5 text-gold-deep" />
                    Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark, PIN Code"
                    className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-blush-light/60 p-4 text-sm text-cocoa">
                  <Store className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="font-semibold">BakeBliss Flagship Studio</p>
                    <p className="text-xs text-cocoa-muted">
                      24 Rosewater Lane, Indiranagar, Bengaluru • Free pickup packaging included
                    </p>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                    <CalendarDays className="h-3.5 w-3.5 text-gold-deep" />
                    {fulfillment === 'delivery' ? 'Delivery Date *' : 'Pickup Date *'}
                  </label>
                  <input
                    required
                    type="date"
                    min={getTodayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                    <Clock className="h-3.5 w-3.5 text-gold-deep" />
                    Preferred Time Slot
                  </label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full rounded-xl border border-gold/30 bg-cream-50 px-4 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                  >
                    <option>10:00 AM – 1:00 PM</option>
                    <option>1:00 PM – 4:00 PM</option>
                    <option>4:00 PM – 7:00 PM</option>
                    <option>7:00 PM – 9:30 PM</option>
                  </select>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cocoa-light">
                  <CreditCard className="h-3.5 w-3.5 text-gold-deep" />
                  Payment Method (Mock)
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'upi', label: 'UPI / GPay' },
                    { id: 'card', label: 'Card' },
                    { id: 'cod', label: 'Pay on Pickup' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPaymentMethod(option.id as 'upi' | 'card' | 'cod')}
                      className={`rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                        paymentMethod === option.id
                          ? 'border-gold bg-blush/60 text-cocoa'
                          : 'border-gold/25 bg-cream-50 text-cocoa-muted hover:border-gold/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="rounded-2xl border border-gold/25 bg-cream-50 p-4">
                <div className="max-h-28 space-y-1.5 overflow-y-auto text-xs">
                  {items.map((item) => (
                    <div key={item.cartKey} className="flex justify-between text-cocoa-muted">
                      <span>
                        {item.quantity}× {item.name} ({item.size})
                      </span>
                      <span className="font-medium text-cocoa">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 space-y-1 border-t border-cream-300 pt-2.5 text-xs text-cocoa-muted">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{fulfillment === 'delivery' ? 'Hand Delivery' : 'Pickup'}</span>
                    <span>{deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-base font-bold text-cocoa">
                    <span>Total</span>
                    <span className="font-serif text-xl">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-cocoa py-3.5 text-sm font-semibold text-cream shadow-soft transition-all hover:bg-cocoa-light hover:shadow-card"
              >
                Place Order • {formatCurrency(total)}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
