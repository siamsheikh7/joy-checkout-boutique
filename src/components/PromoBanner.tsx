import { Truck, RotateCcw, Shield, Headphones } from "lucide-react";

const features = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $150" },
  { icon: RotateCcw, label: "Easy Returns", desc: "30-day return policy" },
  { icon: Shield, label: "Secure Payment", desc: "100% protected" },
  { icon: Headphones, label: "24/7 Support", desc: "Dedicated help" },
];

const PromoBanner = () => {
  return (
    <section className="border-y border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-3 py-5 px-4 lg:px-6">
              <f.icon size={20} className="text-accent shrink-0" />
              <div>
                <p className="font-body text-xs sm:text-sm font-medium text-foreground">{f.label}</p>
                <p className="font-body text-[10px] sm:text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
