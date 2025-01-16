import HeroSec from "@/components/common/HeroSec";
import AboutUs from "@/components/home/AboutUs";
import BlogSection from "@/components/home/BlogsSection";
import ContactForm from "@/components/home/ContactUs";
import Feedback from "@/components/home/Feedback";
import Marquees from "@/components/home/Marquee";
import Services from "@/components/home/Services";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import TestimonialSlider from "@/components/home/TestimonialSlider";

export default function Home() {
  return (
    <div>
      <HeroSec imageUrl="https://medivo-app.s3.us-east-2.amazonaws.com/images/homeHero.svg" title="Same Day Appliance Repair with Warranty" subtitle="We Fix all Brands, From A to Z!"/>
      <AboutUs/>
      <Services/>
      <Marquees/>
      <ContactForm/>
      <TestimonialSlider/>
      <BlogSection allblogs={false}/>
      <Feedback/>
      
    </div>
  );
}
