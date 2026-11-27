import Experience from "@/components/canvas/Experience";
import CartDrawer from "@/components/sections/CartDrawer";
import Customizer from "@/components/sections/Customizer";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import MenuSection from "@/components/sections/MenuSection";
import Navbar from "@/components/sections/Navbar";
import StoryScroll from "@/components/sections/StoryScroll";
import StoreHydrator from "@/components/StoreHydrator";
import Loader from "@/components/ui/Loader";

export default function Home() {
  return (
    <>
      {/* Sabit 3D sahne: tüm bölümlerin arkasında durur, kaydırmayla hareket eder */}
      <Experience />
      <div className="vignette" aria-hidden />

      <Navbar />
      <main data-modal-inert className="relative z-10">
        <Hero />
        <StoryScroll />
        <Customizer />
        <MenuSection />
      </main>
      <Footer />

      <CartDrawer />
      <Loader />
      <StoreHydrator />
      <div className="grain" aria-hidden />
    </>
  );
}
