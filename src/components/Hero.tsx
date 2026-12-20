import { ArrowRight, Award, Sparkles, Star } from 'lucide-react';
import { HERO_IMAGE } from '../data/bakeryData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden pt-20"
    >
      {/* Full-width background cake photography */}
      <img
        src={HERO_IMAGE}
        alt="Handcrafted artisanal chocolate and fresh berry celebration cake from BakeBliss"
        className="absolute inset-0 h-full w-full scale-105 object-cover object-center transition-transform duration-1000"
      />

      {/* Warm artisanal dark-to-blush gradient overlay for high legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(40, 24, 14, 0.86) 0%, rgba(58, 38, 24, 0.68) 52%, rgba(58, 38, 24, 0.42) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream via-cream/25 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="animate-fadeUp inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Boutique Artisan Patisserie
          </div>

          <h1
            className="animate-fadeUp mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl lg:text-6xl xl:text-[4.15rem]"
            style={{ animationDelay: '100ms' }}
          >
            Handcrafted Cakes for Every Sweet Moment
          </h1>

          <p
            className="animate-fadeUp mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Small-batch sponges, couverture chocolate, organic florals, and silky
            buttercreams—baked fresh each morning for birthdays, weddings, and
            quiet celebrations worth remembering.
          </p>

          <div
            className="animate-fadeUp mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            style={{ animationDelay: '260ms' }}
          >
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-cocoa-dark shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#custom-orders"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blush/70 bg-cream/10 px-7 py-4 text-sm font-semibold text-cream backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cream hover:bg-cream/20"
            >
              Order a Custom Cake
            </a>
          </div>

          {/* Trust Row */}
          <div
            className="animate-fadeUp mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/20 pt-7 text-cream/85"
            style={{ animationDelay: '340ms' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex text-gold-light">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-light text-gold-light" />
                ))}
              </div>
              <span className="text-xs font-medium sm:text-sm">
                <strong className="text-cream">4.9/5</strong> from 1,200+ celebrations
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium sm:text-sm">
              <Award className="h-4 w-4 text-gold-light" />
              <span>100% Egg & Eggless Options</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
