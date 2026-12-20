import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Palette,
  Quote,
  Sparkles,
  Star,
  Truck,
  Wheat,
} from 'lucide-react';
import {
  ABOUT_IMAGE_PRIMARY,
  ABOUT_IMAGE_SECONDARY,
  TESTIMONIALS,
} from '../data/bakeryData';

const FEATURES = [
  {
    icon: Wheat,
    title: '100% Fresh Ingredients',
    description:
      'French cultured butter, organic eggs, farm-picked berries, and single-origin Belgian couverture—never premixes or artificial shortcuts.',
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    description:
      'From minimalist floral tiers to hand-painted birthday showstoppers, our pastry studio turns your vision and reference sketches into edible art.',
  },
  {
    icon: Truck,
    title: 'Same-Day Delivery',
    description:
      'Order signature cakes before 2:00 PM for temperature-controlled hand delivery straight to your celebration doorstep.',
  },
];

export default function AboutAndReviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="about" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Artisan Story Block */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden rounded-3xl shadow-card">
                <img
                  src={ABOUT_IMAGE_PRIMARY}
                  alt="BakeBliss pastry chef handcrafting fresh batter and cakes in the studio"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="col-span-5 flex flex-col justify-end gap-4 pt-8">
                <div className="overflow-hidden rounded-3xl shadow-soft">
                  <img
                    src={ABOUT_IMAGE_SECONDARY}
                    alt="Warm artisanal pastries arranged inside BakeBliss"
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="rounded-3xl border border-gold/30 bg-blush/65 p-5 text-center shadow-sm">
                  <p className="font-serif text-3xl font-bold text-cocoa">1,200+</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cocoa-light">
                    Custom Celebrations
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
              <Sparkles className="h-3.5 w-3.5" />
              Our Bakehouse Story
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-cocoa sm:text-4xl lg:text-5xl">
              Baked Slowly with Warmth, Craft & Real Butter
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-cocoa-muted sm:text-base">
              Born from a sunlit home oven in 2019, BakeBliss began with one promise:
              celebration cakes should taste as unforgettable as they look. Today our
              boutique studio whips every meringue fresh, roasts nuts in-house, and hand-tints
              natural buttercreams for a table centerpiece that feels unmistakably yours.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cocoa-muted sm:text-base">
              Whether you’re ordering a classic truffle birthday cake or collaborating on a
              tiered floral wedding centerpiece, we obsess over balanced sweetness, tender
              crumb, and thoughtful presentation.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gold/25 pt-7">
              <div>
                <p className="font-serif text-2xl font-bold text-cocoa sm:text-3xl">6+</p>
                <p className="mt-1 text-xs text-cocoa-muted">Years Baking</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-cocoa sm:text-3xl">4.9★</p>
                <p className="mt-1 text-xs text-cocoa-muted">Customer Rating</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-cocoa sm:text-3xl">100%</p>
                <p className="mt-1 text-xs text-cocoa-muted">Scratch Made</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Feature Highlights (Why Choose Us) */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
              Why Choose BakeBliss
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-cocoa sm:text-4xl">
              Craftsmanship in Every Crumb
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-3xl border border-gold/20 bg-cream-50 p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-card"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/70 text-gold-deep transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-cocoa">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Testimonial Carousel */}
        <div
          className="mt-20 rounded-[2rem] border border-gold/25 bg-gradient-to-br from-blush-light via-cream-50 to-gold-soft/60 px-6 py-12 shadow-card sm:px-12 sm:py-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cream-50 text-gold-deep shadow-sm">
              <Quote className="h-5 w-5" />
            </div>

            <div className="mt-5 flex justify-center gap-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>

            <blockquote
              key={current.id}
              className="animate-fadeIn mt-6 font-serif text-xl italic leading-relaxed text-cocoa sm:text-2xl lg:text-[1.7rem]"
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-7 flex flex-col items-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cocoa text-xs font-bold tracking-wider text-cream">
                {current.initials}
              </div>
              <p className="mt-3 text-sm font-bold text-cocoa">{current.name}</p>
              <p className="text-xs text-cocoa-muted">
                {current.occasion} • {current.cakeOrdered}
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream-50 text-cocoa transition-colors hover:bg-blush/70"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View review by ${item.name}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-8 bg-cocoa' : 'w-2 bg-gold/50 hover:bg-gold'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream-50 text-cocoa transition-colors hover:bg-blush/70"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
