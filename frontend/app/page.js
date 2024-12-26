import HeroSec from "@/components/common/HeroSec";
import AboutUs from "@/components/home/AboutUs";
import ContactForm from "@/components/home/ContactUs";
import Marquee from "@/components/home/Marquee";
import Services from "@/components/home/Services";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSec imageUrl="/home/homeHero.png" title="Same Day Appliance Repair with Warranty" subtitle="We Fix all Brands, From A to Z!"/>
      <AboutUs/>
      <Services/>
      {/* <Marquee/> */}
      <ContactForm/>
    </div>
  );
}
