import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import CategoryCircles from "@/components/CategoryCircles";
import TrendingProducts from "@/components/TrendingProducts";
import FeatureBanner from "@/components/FeatureBanner";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroCarousel />
        <FeatureBanner />
        <CategoryCircles />
        <TrendingProducts />
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />
    </div>
  );
};

export default Index;
