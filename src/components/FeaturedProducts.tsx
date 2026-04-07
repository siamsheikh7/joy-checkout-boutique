import { Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Silk Blend Blazer",
    price: 245,
    originalPrice: 320,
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
  {
    id: 5,
    name: "Oversized Wool Coat",
    price: 389,
    originalPrice: 450,
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&q=80",
    tag: "Sale",
  },
  {
    id: 6,
    name: "Satin Midi Skirt",
    price: 145,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&q=80",
    tag: "New",
  },
  {
    id: 7,
    name: "Classic Oxford Shirt",
    price: 98,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80",
  },
  {
    id: 8,
    name: "Suede Ankle Boots",
    price: 275,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80",
    tag: "Trending",
  },
  {
    id: 9,
    name: "Gold Chain Necklace",
    price: 165,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80",
  },
  {
    id: 10,
    name: "Tailored Slim Chinos",
    price: 115,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80",
    tag: "Sale",
  },
];

const tagColors: Record<string, string> = {
  New: "bg-accent text-accent-foreground",
  Bestseller: "bg-foreground text-primary-foreground",
  Sale: "bg-destructive text-destructive-foreground",
  Trending: "bg-accent text-accent-foreground",
};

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
            className="text-xs tracking-[0.2em] uppercase font-body text-foreground hover:text-accent transition-colors hidden sm:block border-b border-foreground pb-0.5"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {product.tag && (
                  <span className={`absolute top-2 left-2 text-[10px] tracking-[0.15em] uppercase font-body px-2.5 py-1 ${tagColors[product.tag] || "bg-accent text-accent-foreground"}`}>
                    {product.tag}
                  </span>
                )}
                <button
                  className="absolute top-2 right-2 p-1.5 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-accent rounded-full"
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <Heart size={14} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full bg-foreground text-primary-foreground text-[10px] tracking-[0.15em] uppercase font-body py-2.5 hover:bg-accent hover:text-accent-foreground transition-colors">
                    Add to Bag
                  </button>
                </div>
              </div>
              <h3 className="font-body text-xs sm:text-sm font-light text-foreground mb-1 truncate">
                {product.name}
              </h3>
              <div className="flex items-center gap-2">
                <p className="font-body text-sm font-medium text-foreground">
                  ${product.price}
                </p>
                {product.originalPrice && (
                  <p className="font-body text-xs text-muted-foreground line-through">
                    ${product.originalPrice}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
