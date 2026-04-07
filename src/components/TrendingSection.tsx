const trending = [
  {
    title: "Summer Dresses",
    count: "120+ items",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
  },
  {
    title: "Designer Bags",
    count: "85+ items",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
  },
  {
    title: "Men's Suits",
    count: "64+ items",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    title: "Watches",
    count: "45+ items",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
  },
];

const TrendingSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.3em] uppercase font-body text-muted-foreground mb-2">
          What's Hot
        </p>
        <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground">
          Trending Now
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {trending.map((item) => (
          <a
            key={item.title}
            href={`#${item.title.toLowerCase().replace(/\s/g, "-")}`}
            className="group relative aspect-square overflow-hidden rounded-sm bg-muted"
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-300" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-primary-foreground mb-1">
                {item.title}
              </h3>
              <p className="text-primary-foreground/70 text-xs font-body tracking-wider">
                {item.count}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;
