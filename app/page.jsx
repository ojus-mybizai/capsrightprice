import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import WhyUs from "@/components/WhyUs";
import Deals from "@/components/Deals";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import MobileCTABar from "@/components/MobileCTABar";

export default function Home() {
  return (
    <main className="relative pb-16 sm:pb-0">
      <Navbar />
      <Hero />
      <Marquee />
      <Categories />
      <WhyUs />
      <Deals />
      <HowItWorks />
      <Testimonials />
      <Visit />
      <Footer />
      <FloatingCTA />
      <MobileCTABar />
    </main>
  );
}
