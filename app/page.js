import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Institution from "@/components/Institution";
import Stay from "@/components/Stay";
import Features from "@/components/Features";
import Dining from "@/components/Dining";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Find from "@/components/Find";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import { demoBanner } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <div className="demo-bar">{demoBanner}</div>
      <Nav />
      <Hero />
      <Marquee />
      <Institution />
      <Stay />
      <Features />
      <Dining />
      <Gallery />
      <Reviews />
      <Find />
      <Booking />
      <Footer />
    </main>
  );
}
