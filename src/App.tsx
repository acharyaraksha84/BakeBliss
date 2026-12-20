import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureMenu from './components/SignatureMenu';
import CustomCakeBuilder from './components/CustomCakeBuilder';
import AboutAndReviews from './components/AboutAndReviews';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { CakeItem, CartItem, CustomCakeConfig } from './types';

const CART_STORAGE_KEY = 'bakebliss_cart_v1';
const CUSTOM_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1614878257906-91bdeb16c470?auto=format&fit=crop&w=900&q=80';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (cake: CakeItem, sizeLabel: string, unitPrice: number) => {
    const cartKey = `${cake.id}__${sizeLabel}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: cake.id,
          name: cake.name,
          size: sizeLabel,
          unitPrice,
          quantity: 1,
          image: cake.image,
        },
      ];
    });
    showToast(`Added ${cake.name} (${sizeLabel}) to your box`);
  };

  const handleAddCustomToCart = (config: CustomCakeConfig, totalPrice: number) => {
    const summary = `${config.flavor} • ${config.spongeType} • ${config.frosting} • ${config.eggPreference}${
      config.message ? ` • "${config.message}"` : ''
    }`;
    const cartKey = `custom__${Date.now()}`;
    setCartItems((prev) => [
      ...prev,
      {
        cartKey,
        id: cartKey,
        name: `Custom ${config.flavor} Cake`,
        size: config.tierSize,
        unitPrice: totalPrice,
        quantity: 1,
        image: config.inspirationPhotoUrl || CUSTOM_FALLBACK_IMAGE,
        isCustom: true,
        customSummary: summary,
      },
    ]);
    setIsCartOpen(true);
    showToast('Custom cake added to your box!');
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderConfirmed = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream text-cocoa">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <SignatureMenu onAddToCart={handleAddToCart} />
        <CustomCakeBuilder onAddCustomToCart={handleAddCustomToCart} />
        <AboutAndReviews />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cartItems}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fadeUp fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-gold/40 bg-cocoa px-5 py-3 text-sm font-medium text-cream shadow-card"
        >
          <CheckCircle2 className="h-4 w-4 text-gold-light" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
