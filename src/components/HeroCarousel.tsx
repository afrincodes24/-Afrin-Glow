import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const slides = [
  { image: hero1, titleKey: "heroTitle1", subKey: "heroSub1" },
  { image: hero2, titleKey: "heroTitle2", subKey: "heroSub2" },
  { image: hero3, titleKey: "heroTitle3", subKey: "heroSub3" },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const { t } = useLanguage();

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={t(slide.titleKey)}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6 md:px-12">
              <div className="max-w-xl">
                <h1
                  className={`font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4 transition-all duration-700 ${
                    i === current ? "animate-fade-in" : "opacity-0"
                  }`}
                >
                  {t(slide.titleKey)}
                </h1>
                <p
                  className={`font-body text-lg md:text-xl text-primary-foreground/80 mb-8 transition-all duration-700 delay-200 ${
                    i === current ? "animate-fade-in" : "opacity-0"
                  }`}
                >
                  {t(slide.subKey)}
                </p>
                <button className="brand-gradient text-primary-foreground font-body font-semibold px-8 py-3 rounded-full brand-glow hover:opacity-90 transition-opacity">
                  {t("shopNow")}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 hover:bg-primary/10 transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="w-6 h-6 text-foreground" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 glass rounded-full p-2 hover:bg-primary/10 transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="w-6 h-6 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current
                ? "bg-primary-foreground w-8"
                : "bg-primary-foreground/40"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
