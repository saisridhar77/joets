import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import Dining from "@/components/Dining";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import { demoBanner } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <div className="demo-bar">{demoBanner}</div>
      <Nav />
      <Hero />
      <Rooms />
      <Amenities />
      <Dining />
      <Gallery />
      <Reviews />
      <Location />
      <Booking />
      <Footer />
    </main>
  );
}
