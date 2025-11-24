import Hero from "@/components/Hero";
import ProductList from "@/components/ProductList";
// import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import NewArrivals from "@/components/NewArrivals";
import FeaturedCollections from "@/components/FeaturedCollections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-firvt-black">
      <Navbar />
      <Hero />
      {/* <Marquee /> */}
      <NewArrivals />
      <FeaturedCollections />
      <ProductList />
      <Footer />
    </main>
  );
}
