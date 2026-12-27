import SiteHeader from "./components/SiteHeader";
import HeroSection from "./components/HeroSection";
import FeaturedVenues from "./components/FeaturedVenues";
import VenueCategories from "./components/VenueCategories";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import SiteFooter from "./components/SiteFooter";
export default function Home() {
  return (
    <>
      <SiteHeader />
      <HeroSection />
      <FeaturedVenues />
      <VenueCategories />
      <HowItWorks />
      <WhyChooseUs />
      <SiteFooter />
    </>
  );
}