import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sidebarLinks = [
  { label: "New Arrivals", icon: "✦", href: "#new" },
  { label: "Women's Fashion", icon: "♀", href: "#women" },
  { label: "Men's Fashion", icon: "♂", href: "#men" },
  { label: "Accessories", icon: "◆", href: "#accessories" },
  { label: "Shoes & Bags", icon: "◇", href: "#shoes" },
  { label: "Jewelry", icon: "❖", href: "#jewelry" },
  { label: "Sale", icon: "★", href: "#sale" },
];

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80",
    title: "Spring/Summer 2026",
    subtitle: "The New Edit",
    cta: "Shop Now",
  },
  {
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
    title: "Trending Now",
    subtitle: "Bold & Beautiful",
    cta: "Explore",
  },
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80",
    title: "Limited Edition",
    subtitle: "Exclusive Drops",
    cta: "Discover",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setCurrent((c) => (c + 1) % heroSlides.length);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
      <div className="flex gap-4 lg:gap-6">
        {/* Left sidebar nav */}
        <div className="hidden lg:flex flex-col w-56 shrink-0 bg-card border border-border rounded-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h3 className="font-display text-lg font-semibold text-foreground">Categories</h3>
          </div>
          <nav className="flex-1">
            {sidebarLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-200 border-b border-border/50 last:border-b-0"
              >
                <span className="text-xs w-4 text-center">{link.icon}</span>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right carousel */}
        <div className="flex-1 relative rounded-sm overflow-hidden aspect-[16/9] lg:aspect-auto lg:h-[420px] bg-muted">
          {heroSlides.map((slide, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-foreground/30" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
                <p className="text-primary-foreground/80 text-xs tracking-[0.3em] uppercase font-body mb-2">
                  {slide.title}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-primary-foreground mb-4 leading-tight">
                  {slide.subtitle}
                </h2>
                <a
                  href="#shop"
                  className="inline-block w-fit bg-primary-foreground text-foreground px-8 py-3 text-xs tracking-[0.25em] uppercase font-body font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
                >
                  {slide.cta}
                </a>
              </div>
            </div>
          ))}

          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-background/60 backdrop-blur-sm rounded-full text-foreground hover:bg-background/80 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-background/60 backdrop-blur-sm rounded-full text-foreground hover:bg-background/80 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-primary-foreground w-6" : "bg-primary-foreground/50"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
