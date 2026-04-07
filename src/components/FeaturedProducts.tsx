import { Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Silk Blend Blazer",
    price: 245,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    tag: "New",
  },
  {
    id: 2,
    name: "Linen Wide Trousers",
    price: 128,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80",
  },
  {
    id: 3,
    name: "Cashmere Knit Sweater",
    price: 195,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80",
    tag: "Bestseller",
  },
  {
    id: 4,
    name: "Leather Crossbody Bag",
    price: 320,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-secondary py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase font-body text-muted-foreground mb-2">
              Curated Selection
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground">
              Featured Pieces
            </h2>
          </div>
          <a
            href="#all"
            className="text-xs tracking-[0.2em] uppercase font-body text-foreground hover:text-accent transition-colors hidden sm:block"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] tracking-[0.15em] uppercase font-body px-3 py-1">
                    {product.tag}
                  </span>
                )}
                <button
                  className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-accent"
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <Heart size={16} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full bg-foreground text-primary-foreground text-xs tracking-[0.15em] uppercase font-body py-3 hover:bg-accent hover:text-accent-foreground transition-colors">
                    Add to Bag
                  </button>
                </div>
              </div>
              <h3 className="font-body text-sm font-light text-foreground mb-1">
                {product.name}
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                ${product.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
