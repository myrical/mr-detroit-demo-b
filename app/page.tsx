import StoreProvider from "@/components/StoreProvider";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustTicker from "@/components/TrustTicker";
import Lineup from "@/components/Lineup";
import Categories from "@/components/Categories";
import Story from "@/components/Story";
import WhyProGrade from "@/components/WhyProGrade";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <StoreProvider>
      <Nav />
      <main>
        <Hero />
        <TrustTicker />
        <Lineup />
        <Categories />
        <Story />
        <WhyProGrade />
        <Newsletter />
      </main>
      <Footer />
    </StoreProvider>
  );
}
