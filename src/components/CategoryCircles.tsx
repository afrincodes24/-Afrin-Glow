import { useLanguage } from "@/contexts/LanguageContext";
import { Sparkles, Droplets, Scissors, Wind, Shirt, Gem, ShoppingBag, Watch } from "lucide-react";

const categories = [
  { key: "makeup", icon: Sparkles },
  { key: "skincare", icon: Droplets },
  { key: "haircare", icon: Scissors },
  { key: "fragrance", icon: Wind },
  { key: "clothing", icon: Shirt },
  { key: "jewelry", icon: Gem },
  { key: "bags", icon: ShoppingBag },
  { key: "watches", icon: Watch },
];

const CategoryCircles = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          {t("categories")}
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
          {categories.map(({ key, icon: Icon }) => (
            <button
              key={key}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent flex items-center justify-center border-2 border-transparent group-hover:border-primary group-hover:brand-glow-sm transition-all duration-300">
                <Icon className="w-7 h-7 md:w-8 md:h-8 text-accent-foreground group-hover:text-primary transition-colors" />
              </div>
              <span className="font-body text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {t(key)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCircles;
