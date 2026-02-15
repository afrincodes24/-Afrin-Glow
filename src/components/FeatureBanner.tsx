import { useLanguage } from "@/contexts/LanguageContext";
import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";

const features = [
  { icon: Truck, en: "Free Shipping", bn: "ফ্রি শিপিং", subEn: "On orders over ৳2000", subBn: "৳২০০০ এর উপরে" },
  { icon: ShieldCheck, en: "Secure Payment", bn: "নিরাপদ পেমেন্ট", subEn: "100% secure checkout", subBn: "১০০% নিরাপদ" },
  { icon: RotateCcw, en: "Easy Returns", bn: "সহজ রিটার্ন", subEn: "7-day return policy", subBn: "৭ দিনের রিটার্ন" },
  { icon: Headphones, en: "24/7 Support", bn: "২৪/৭ সাপোর্ট", subEn: "Dedicated support", subBn: "ডেডিকেটেড সাপোর্ট" },
];

const FeatureBanner = () => {
  const { language } = useLanguage();

  return (
    <section className="py-12 border-y border-border bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map(({ icon: Icon, en, bn, subEn, subBn }, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground">
                  {language === "bn" ? bn : en}
                </h4>
                <p className="font-body text-xs text-muted-foreground">
                  {language === "bn" ? subBn : subEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureBanner;
