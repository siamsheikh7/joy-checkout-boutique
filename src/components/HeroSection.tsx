const HeroSection = () => {
  return (
    <section className="relative h-[70vh] lg:h-[85vh] overflow-hidden bg-secondary">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, hsl(var(--foreground) / 0.15), hsl(var(--foreground) / 0.4)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80')`,
        }}
      />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 animate-slide-up">
        <p className="text-primary-foreground/80 text-xs sm:text-sm tracking-[0.3em] uppercase font-body mb-4">
          Spring/Summer 2026
        </p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-8xl font-semibold text-primary-foreground mb-6 leading-tight">
          The New Edit
        </h1>
        <p className="text-primary-foreground/70 font-body font-light text-sm sm:text-base max-w-md mb-8">
          Discover curated pieces that define the season's effortless elegance
        </p>
        <a
          href="#shop"
          className="inline-block bg-primary-foreground text-foreground px-10 py-3.5 text-xs tracking-[0.25em] uppercase font-body font-medium hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
