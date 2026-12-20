import { useRef, useState, ChangeEvent, FormEvent } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  ImagePlus,
  Leaf,
  ShoppingBag,
  Sparkles,
  Trash2,
  Send,
} from 'lucide-react';
import { CUSTOM_OPTIONS } from '../data/bakeryData';
import { CustomCakeConfig } from '../types';
import { formatCurrency, generateOrderId, getTodayISO } from '../utils/format';

interface CustomCakeBuilderProps {
  onAddCustomToCart: (config: CustomCakeConfig, totalPrice: number) => void;
}

export default function CustomCakeBuilder({ onAddCustomToCart }: CustomCakeBuilderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [inquirySubmittedId, setInquirySubmittedId] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const [config, setConfig] = useState<CustomCakeConfig>({
    flavor: CUSTOM_OPTIONS.flavors[0].name,
    spongeType: CUSTOM_OPTIONS.sponges[0].name,
    frosting: CUSTOM_OPTIONS.frostings[1].name,
    tierSize: CUSTOM_OPTIONS.tierSizes[1].name,
    eggPreference: 'Eggless',
    message: 'Happy Birthday!',
    deliveryDate: getTodayISO(),
    inspirationPhotoName: '',
    inspirationPhotoUrl: null,
    notes: '',
  });

  const selectedFlavor =
    CUSTOM_OPTIONS.flavors.find((f) => f.name === config.flavor) ?? CUSTOM_OPTIONS.flavors[0];
  const selectedSponge =
    CUSTOM_OPTIONS.sponges.find((s) => s.name === config.spongeType) ?? CUSTOM_OPTIONS.sponges[0];
  const selectedFrosting =
    CUSTOM_OPTIONS.frostings.find((f) => f.name === config.frosting) ??
    CUSTOM_OPTIONS.frostings[0];
  const selectedTier =
    CUSTOM_OPTIONS.tierSizes.find((t) => t.name === config.tierSize) ??
    CUSTOM_OPTIONS.tierSizes[0];

  const estimatedTotal =
    selectedTier.basePrice +
    selectedFlavor.priceAdd +
    selectedSponge.priceAdd +
    selectedFrosting.priceAdd;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setConfig((prev) => ({
          ...prev,
          inspirationPhotoName: file.name,
          inspirationPhotoUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setConfig((prev) => ({ ...prev, inspirationPhotoName: '', inspirationPhotoUrl: null }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddToCart = () => {
    onAddCustomToCart(config, estimatedTotal);
    setAddedToCart(true);
    window.setTimeout(() => setAddedToCart(false), 1800);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setInquirySubmittedId(generateOrderId());
  };

  return (
    <section
      id="custom-orders"
      className="relative overflow-hidden border-y border-gold/20 bg-cream-200/60 py-20 sm:py-24"
    >
      {/* Subtle decorative blush orbs */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
            <Sparkles className="h-3.5 w-3.5" />
            Bespoke Cake Studio
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-cocoa sm:text-4xl lg:text-5xl">
            Design Your Custom Cake
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
            Curate every layer, frosting, and finishing detail below. See a live preview
            and instant estimate, then add directly to your box or send an inquiry.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Configurator Form */}
          <form
            onSubmit={handleInquirySubmit}
            className="space-y-7 rounded-3xl border border-gold/25 bg-cream-50 p-6 shadow-soft sm:p-8 lg:col-span-7"
          >
            {/* 1. Flavor */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light">
                1. Choose Flavor
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {CUSTOM_OPTIONS.flavors.map((flavor) => {
                  const active = config.flavor === flavor.name;
                  return (
                    <button
                      key={flavor.name}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, flavor: flavor.name }))}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                        active
                          ? 'border-gold bg-blush/55 text-cocoa shadow-sm'
                          : 'border-cream-300 bg-cream text-cocoa/85 hover:border-gold/50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium">
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-cocoa/15 shadow-inner"
                          style={{ backgroundColor: flavor.swatch }}
                        />
                        {flavor.name}
                      </span>
                      <span className="text-xs font-semibold text-gold-deep">
                        {flavor.priceAdd === 0 ? 'Incl.' : `+${formatCurrency(flavor.priceAdd)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Sponge & 3. Frosting */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sponge-type"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light"
                >
                  2. Sponge Type
                </label>
                <select
                  id="sponge-type"
                  value={config.spongeType}
                  onChange={(e) => setConfig((prev) => ({ ...prev, spongeType: e.target.value }))}
                  className="w-full rounded-xl border border-gold/30 bg-cream px-4 py-3 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                >
                  {CUSTOM_OPTIONS.sponges.map((sponge) => (
                    <option key={sponge.name} value={sponge.name}>
                      {sponge.name}{' '}
                      {sponge.priceAdd === 0 ? '(Incl.)' : `(+${formatCurrency(sponge.priceAdd)})`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="frosting-type"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light"
                >
                  3. Frosting
                </label>
                <select
                  id="frosting-type"
                  value={config.frosting}
                  onChange={(e) => setConfig((prev) => ({ ...prev, frosting: e.target.value }))}
                  className="w-full rounded-xl border border-gold/30 bg-cream px-4 py-3 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                >
                  {CUSTOM_OPTIONS.frostings.map((frosting) => (
                    <option key={frosting.name} value={frosting.name}>
                      {frosting.name} (+{formatCurrency(frosting.priceAdd)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Tier Size */}
            <div>
              <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light">
                4. Tier Size
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {CUSTOM_OPTIONS.tierSizes.map((tier) => {
                  const active = config.tierSize === tier.name;
                  return (
                    <button
                      key={tier.name}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, tierSize: tier.name }))}
                      className={`flex flex-col rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-gold bg-blush/55 text-cocoa shadow-sm'
                          : 'border-cream-300 bg-cream text-cocoa/85 hover:border-gold/50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{tier.name}</span>
                        <span className="text-xs font-bold text-gold-deep">
                          {formatCurrency(tier.basePrice)}
                        </span>
                      </div>
                      <span className="mt-1 text-xs text-cocoa-muted">{tier.servings}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Egg / Eggless & Delivery Date */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light">
                  5. Dietary Preference
                </span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-cream-200 p-1">
                  {(['Eggless', 'Egg'] as const).map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, eggPreference: pref }))}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition-all ${
                        config.eggPreference === pref
                          ? 'bg-cream-50 text-cocoa shadow-sm'
                          : 'text-cocoa-muted hover:text-cocoa'
                      }`}
                    >
                      {pref === 'Eggless' && <Leaf className="h-3.5 w-3.5 text-gold-deep" />}
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="delivery-date"
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light"
                >
                  <CalendarDays className="h-3.5 w-3.5 text-gold-deep" />
                  Delivery Date *
                </label>
                <input
                  id="delivery-date"
                  required
                  type="date"
                  min={getTodayISO()}
                  value={config.deliveryDate}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, deliveryDate: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gold/30 bg-cream px-4 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
                />
              </div>
            </div>

            {/* 6. Custom Message */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="cake-message"
                  className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light"
                >
                  6. Custom Message on Cake
                </label>
                <span className="text-[11px] text-cocoa-muted">
                  {config.message.length}/40
                </span>
              </div>
              <input
                id="cake-message"
                type="text"
                maxLength={40}
                value={config.message}
                onChange={(e) => setConfig((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="e.g., Happy 25th Birthday, Aarav!"
                className="w-full rounded-xl border border-gold/30 bg-cream px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
              />
            </div>

            {/* 7. Upload Inspiration Photo */}
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-cocoa-light">
                7. Upload Inspiration Photo (Optional)
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="inspiration-upload"
              />

              {config.inspirationPhotoUrl ? (
                <div className="flex items-center gap-4 rounded-2xl border border-gold/35 bg-cream p-3">
                  <img
                    src={config.inspirationPhotoUrl}
                    alt="Uploaded cake inspiration"
                    className="h-16 w-16 rounded-xl object-cover shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-cocoa">
                      {config.inspirationPhotoName}
                    </p>
                    <p className="text-xs text-gold-deep">Ready for our pastry artists</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    aria-label="Remove inspiration photo"
                    className="rounded-xl p-2 text-cocoa-muted transition-colors hover:bg-blush/60 hover:text-cocoa"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="inspiration-upload"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/40 bg-cream px-6 py-7 text-center transition-colors hover:border-gold hover:bg-blush-light/50"
                >
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blush/65 text-gold-deep">
                    <ImagePlus className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-semibold text-cocoa">
                    Click to attach a sketch or reference photo
                  </p>
                  <p className="mt-1 text-xs text-cocoa-muted">PNG, JPG, or WEBP up to 10 MB</p>
                </label>
              )}
            </div>

            {/* Inquiry Confirmation Banner */}
            {inquirySubmittedId && (
              <div className="animate-fadeIn flex items-start gap-3 rounded-2xl border border-gold/40 bg-blush-light p-4 text-sm text-cocoa">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-semibold">
                    Custom Inquiry Sent! Ref: {inquirySubmittedId}
                  </p>
                  <p className="mt-0.5 text-xs text-cocoa-muted">
                    Our cake designers will call or WhatsApp you within 2 hours to finalize
                    palette, toppers, and delivery timing for {config.deliveryDate}.
                  </p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all duration-300 ${
                  addedToCart
                    ? 'bg-gold text-cocoa-dark shadow-glow'
                    : 'bg-cocoa text-cream shadow-soft hover:bg-cocoa-light'
                }`}
              >
                {addedToCart ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Added to Cake Box
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add Custom Cake • {formatCurrency(estimatedTotal)}
                  </>
                )}
              </button>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full border border-gold bg-cream-50 px-6 py-3.5 text-sm font-semibold text-cocoa transition-colors hover:bg-blush/55"
              >
                <Send className="h-4 w-4 text-gold-deep" />
                Send Inquiry
              </button>
            </div>
          </form>

          {/* Live Cake Preview & Estimate Card */}
          <div className="rounded-3xl border border-gold/30 bg-cream-50 p-6 shadow-card sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                Live Preview
              </span>
              {config.eggPreference === 'Eggless' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blush/70 px-3 py-1 text-[11px] font-semibold text-cocoa">
                  <Leaf className="h-3 w-3" />
                  100% Eggless
                </span>
              )}
            </div>

            {/* Dynamic SVG Tier Preview */}
            <div className="relative mt-5 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-cream-200/70 via-blush-light/45 to-cream-200/90 px-4 py-8">
              <svg
                viewBox="0 0 260 220"
                className="h-48 w-full max-w-[260px] drop-shadow-md"
                aria-label="Live custom cake tier preview"
              >
                {/* Cake Stand */}
                <ellipse cx="130" cy="196" rx="105" ry="12" fill="#D9BA95" />
                <ellipse cx="130" cy="192" rx="105" ry="10" fill="#EFE3D2" />
                <rect x="115" y="196" width="30" height="16" rx="4" fill="#C59B6D" />

                {/* Bottom Tier */}
                <g>
                  <rect
                    x="45"
                    y="126"
                    width="170"
                    height="66"
                    rx="14"
                    fill={selectedFrosting.color}
                    stroke="#C59B6D"
                    strokeWidth="1.5"
                  />
                  {/* Flavor Ribbon / Filling Band */}
                  <rect
                    x="45"
                    y="156"
                    width="170"
                    height="8"
                    fill={selectedFlavor.swatch}
                    opacity="0.82"
                  />
                  {/* Subtle Gold Trim */}
                  <line
                    x1="46"
                    y1="184"
                    x2="214"
                    y2="184"
                    stroke="#C59B6D"
                    strokeWidth="3"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                  />
                </g>

                {/* Middle Tier (2 or 3 tiers) */}
                {selectedTier.tiers >= 2 && (
                  <g className="transition-all duration-500">
                    <rect
                      x="68"
                      y="76"
                      width="124"
                      height="52"
                      rx="12"
                      fill={selectedFrosting.color}
                      stroke="#C59B6D"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="68"
                      y="98"
                      width="124"
                      height="6"
                      fill={selectedFlavor.swatch}
                      opacity="0.82"
                    />
                  </g>
                )}

                {/* Top Tier (3 tiers) */}
                {selectedTier.tiers >= 3 && (
                  <g className="transition-all duration-500">
                    <rect
                      x="92"
                      y="36"
                      width="76"
                      height="42"
                      rx="10"
                      fill={selectedFrosting.color}
                      stroke="#C59B6D"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="92"
                      y="54"
                      width="76"
                      height="5"
                      fill={selectedFlavor.swatch}
                      opacity="0.82"
                    />
                  </g>
                )}

                {/* Floral / Berry Crown */}
                <g
                  transform={`translate(130, ${
                    selectedTier.tiers === 3 ? 34 : selectedTier.tiers === 2 ? 74 : 124
                  })`}
                >
                  <circle cx="-16" cy="0" r="7" fill="#E2B4AD" />
                  <circle cx="0" cy="-4" r="8" fill="#F3D5D0" stroke="#C59B6D" strokeWidth="1" />
                  <circle cx="16" cy="0" r="6.5" fill="#C59B6D" />
                  <circle cx="8" cy="-5" r="4" fill="#3A2618" opacity="0.2" />
                </g>
              </svg>

              {/* Inscription Preview */}
              <div className="mt-3 max-w-full rounded-full border border-gold/35 bg-cream-50/90 px-4 py-1.5 text-center shadow-sm">
                <p className="truncate font-serif text-sm italic text-cocoa">
                  “{config.message || 'Your Custom Message'}”
                </p>
              </div>
            </div>

            {/* Summary Specs */}
            <dl className="mt-6 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                <dt className="text-cocoa-muted">Flavor</dt>
                <dd className="font-semibold text-cocoa">{config.flavor}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                <dt className="text-cocoa-muted">Sponge</dt>
                <dd className="font-semibold text-cocoa">{config.spongeType}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                <dt className="text-cocoa-muted">Frosting</dt>
                <dd className="text-right font-semibold text-cocoa">{config.frosting}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                <dt className="text-cocoa-muted">Size</dt>
                <dd className="text-right font-semibold text-cocoa">{config.tierSize}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                <dt className="text-cocoa-muted">Delivery</dt>
                <dd className="font-semibold text-cocoa">{config.deliveryDate}</dd>
              </div>
              {config.inspirationPhotoName && (
                <div className="flex justify-between gap-2 border-b border-cream-300/70 pb-2">
                  <dt className="text-cocoa-muted">Reference</dt>
                  <dd className="max-w-[160px] truncate font-semibold text-gold-deep">
                    {config.inspirationPhotoName}
                  </dd>
                </div>
              )}
            </dl>

            {/* Total Estimate */}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-cocoa px-5 py-4 text-cream">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  Estimated Total
                </p>
                <p className="text-xs text-cream/75">{selectedTier.servings}</p>
              </div>
              <span className="font-serif text-3xl font-bold text-cream">
                {formatCurrency(estimatedTotal)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
