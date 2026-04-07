const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <div>
          <h4 className="font-display text-xl font-semibold mb-4">MAISON</h4>
          <p className="text-primary-foreground/60 text-sm font-body font-light leading-relaxed">
            Curated fashion for the modern individual.
          </p>
        </div>
        {[
          { title: "Shop", links: ["New Arrivals", "Women", "Men", "Accessories", "Sale"] },
          { title: "Help", links: ["FAQs", "Shipping", "Returns", "Contact Us"] },
          { title: "Company", links: ["About", "Careers", "Sustainability", "Press"] },
        ].map((col) => (
          <div key={col.title}>
            <h5 className="text-xs tracking-[0.2em] uppercase font-body mb-4">{col.title}</h5>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-primary-foreground/60 text-sm font-body font-light hover:text-primary-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
        <p className="text-primary-foreground/40 text-xs font-body">
          © 2026 MAISON. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
