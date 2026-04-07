import { useState } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";

const navLinks = [
  { label: "New Arrivals", href: "#new" },
  { label: "Women", href: "#women" },
  { label: "Men", href: "#men" },
  { label: "Accessories", href: "#accessories" },
  { label: "Sale", href: "#sale" },
];

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-foreground text-primary-foreground text-center py-2 text-xs tracking-[0.2em] uppercase font-body">
        Free shipping on orders over $150
      </div>

      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <a href="/" className="font-display text-2xl lg:text-3xl font-semibold tracking-wide text-foreground">
              MAISON
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-body font-light tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-foreground hover:text-accent transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button className="p-2 text-foreground hover:text-accent transition-colors relative" aria-label="Wishlist">
                <Heart size={20} />
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-body">
                  2
                </span>
              </button>
              <button className="p-2 text-foreground hover:text-accent transition-colors relative" aria-label="Cart">
                <ShoppingBag size={20} />
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-body">
                  3
                </span>
              </button>
              <button className="p-2 text-foreground hover:text-accent transition-colors hidden sm:block" aria-label="Account">
                <User size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-border animate-fade-in">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-3 bg-secondary border-none rounded-sm text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border animate-fade-in bg-background">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm font-body tracking-widest uppercase text-foreground py-2"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-border">
                <a href="#account" className="flex items-center gap-3 text-sm font-body tracking-wide text-foreground py-2">
                  <User size={18} />
                  Sign In / Register
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
