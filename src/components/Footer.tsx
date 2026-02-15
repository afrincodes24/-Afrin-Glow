import { Facebook, Instagram, Twitter, Youtube, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display text-2xl font-bold mb-4">Afrin Glow</h2>
            <p className="font-body text-sm text-background/60 mb-6 leading-relaxed">
              {t("aboutUs")} — Your one-stop destination for beauty, fashion, accessories & wellness.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">{t("shop")}</h3>
            <ul className="space-y-2.5">
              {["beauty", "fashion", "accessories", "wellness"].map((key) => (
                <li key={key}>
                  <a href="#" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">{t("customerService")}</h3>
            <ul className="space-y-2.5">
              {["faq", "shippingInfo", "returns", "contactUs"].map((key) => (
                <li key={key}>
                  <a href="#" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">{t("newsletter")}</h3>
            <p className="font-body text-sm text-background/60 mb-4">
              {t("subscribe")}
            </p>
            <div className="flex rounded-full overflow-hidden border border-background/20">
              <input
                type="email"
                placeholder={t("emailPlaceholder")}
                className="flex-1 px-4 py-2.5 bg-transparent text-sm font-body text-background placeholder:text-background/40 outline-none"
              />
              <button className="brand-gradient px-4 hover:opacity-90 transition-opacity">
                <Send className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-background/40">
            © 2026 Afrin Glow. {t("allRights")}
          </p>
          <div className="flex gap-6">
            {["privacyPolicy", "termsConditions"].map((key) => (
              <a key={key} href="#" className="font-body text-xs text-background/40 hover:text-primary transition-colors">
                {t(key)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
