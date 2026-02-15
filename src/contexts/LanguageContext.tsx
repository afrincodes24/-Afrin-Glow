import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "bn";

interface Translations {
  [key: string]: { en: string; bn: string };
}

const translations: Translations = {
  // Navbar
  home: { en: "Home", bn: "হোম" },
  shop: { en: "Shop", bn: "শপ" },
  beauty: { en: "Beauty", bn: "বিউটি" },
  fashion: { en: "Fashion", bn: "ফ্যাশন" },
  accessories: { en: "Accessories", bn: "অ্যাক্সেসরিজ" },
  wellness: { en: "Wellness", bn: "ওয়েলনেস" },
  searchPlaceholder: { en: "Search products...", bn: "পণ্য খুঁজুন..." },
  cart: { en: "Cart", bn: "কার্ট" },
  wishlist: { en: "Wishlist", bn: "উইশলিস্ট" },
  account: { en: "Account", bn: "অ্যাকাউন্ট" },
  login: { en: "Login", bn: "লগইন" },
  signup: { en: "Sign Up", bn: "সাইন আপ" },

  // Hero
  heroTitle1: { en: "Glow Like Never Before", bn: "আগের মতো গ্লো করুন" },
  heroSub1: { en: "Discover premium skincare & beauty essentials curated just for you.", bn: "আপনার জন্য তৈরি প্রিমিয়াম স্কিনকেয়ার ও বিউটি এসেনশিয়ালস আবিষ্কার করুন।" },
  heroTitle2: { en: "New Fashion Collection", bn: "নতুন ফ্যাশন কালেকশন" },
  heroSub2: { en: "Elegant styles for the modern woman. Shop the latest trends.", bn: "আধুনিক নারীর জন্য মার্জিত স্টাইল। সর্বশেষ ট্রেন্ড কিনুন।" },
  heroTitle3: { en: "Jewelry That Speaks", bn: "গয়না যা কথা বলে" },
  heroSub3: { en: "Handcrafted pieces to complete your perfect look.", bn: "আপনার নিখুঁত লুক সম্পূর্ণ করতে হাতে তৈরি গয়না।" },
  shopNow: { en: "Shop Now", bn: "এখনই কিনুন" },
  explore: { en: "Explore", bn: "এক্সপ্লোর" },

  // Categories
  categories: { en: "Shop by Category", bn: "ক্যাটাগরি অনুযায়ী কিনুন" },
  makeup: { en: "Makeup", bn: "মেকআপ" },
  skincare: { en: "Skincare", bn: "স্কিনকেয়ার" },
  haircare: { en: "Haircare", bn: "হেয়ারকেয়ার" },
  fragrance: { en: "Fragrance", bn: "সুগন্ধি" },
  clothing: { en: "Clothing", bn: "পোশাক" },
  jewelry: { en: "Jewelry", bn: "গয়না" },
  bags: { en: "Bags", bn: "ব্যাগ" },
  watches: { en: "Watches", bn: "ঘড়ি" },

  // Trending
  trending: { en: "Trending Now", bn: "ট্রেন্ডিং" },
  addToCart: { en: "Add to Cart", bn: "কার্টে যোগ করুন" },
  viewAll: { en: "View All", bn: "সব দেখুন" },

  // Footer
  aboutUs: { en: "About Us", bn: "আমাদের সম্পর্কে" },
  contactUs: { en: "Contact Us", bn: "যোগাযোগ করুন" },
  privacyPolicy: { en: "Privacy Policy", bn: "গোপনীয়তা নীতি" },
  termsConditions: { en: "Terms & Conditions", bn: "শর্তাবলী" },
  newsletter: { en: "Subscribe to Newsletter", bn: "নিউজলেটারে সাবস্ক্রাইব করুন" },
  emailPlaceholder: { en: "Enter your email", bn: "আপনার ইমেইল দিন" },
  subscribe: { en: "Subscribe", bn: "সাবস্ক্রাইব" },
  allRights: { en: "All Rights Reserved", bn: "সর্বস্বত্ব সংরক্ষিত" },
  customerService: { en: "Customer Service", bn: "কাস্টমার সার্ভিস" },
  faq: { en: "FAQ", bn: "জিজ্ঞাসা" },
  shippingInfo: { en: "Shipping Info", bn: "শিপিং তথ্য" },
  returns: { en: "Returns & Refunds", bn: "রিটার্ন ও রিফান্ড" },
  followUs: { en: "Follow Us", bn: "আমাদের ফলো করুন" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
