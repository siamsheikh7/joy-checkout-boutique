const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80",
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
  },
];

const CategoryGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold text-center mb-12 text-foreground">
        Shop by Category
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href={`#${cat.name.toLowerCase()}`}
            className="group relative aspect-[3/4] overflow-hidden bg-muted"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-2xl font-semibold text-primary-foreground">
                {cat.name}
              </h3>
              <p className="text-primary-foreground/70 text-xs tracking-[0.2em] uppercase font-body mt-1">
                Explore →
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
