import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {
  const data = {
    title: "Refrigerator Repair Services",
    description:
      "Welcome to A2Z Appliance Service, your trusted partner for all your refrigerator repair needs. Our team of skilled technicians is dedicated to providing reliable and efficient repair services to ensure that your refrigerator is running smoothly and keeping your food fresh.",
    subtitle: "Our Refrigerator Repair Services Include:",
    listItems: [
      "Diagnostic Services: Our technicians are trained to diagnose and troubleshoot a wide range of refrigerator issues, including temperature fluctuations, unusual noises, and malfunctioning components.",
      "Comprehensive Repairs: Whether it's a faulty compressor, a broken ice maker, or malfunctioning thermostat, our team has the expertise to repair all types and brands of refrigerators promptly and effectively.",
      "Replacement Parts: We use only genuine replacement parts to ensure the quality and longevity of our repairs. From motors and compressors to seals and gaskets, we have access to a wide range of parts to quickly restore your refrigerator to optimal working condition.",
      "Preventive Maintenance: In addition to repairs, we offer preventive maintenance services to help extend the life of your refrigerator and prevent future issues. Our maintenance services include cleaning condenser coils, checking door seals, and inspecting and calibrating temperature settings.",
    ],
    highlightText:
      "Don’t let a malfunctioning refrigerator spoil your food or disrupt your daily routine. Trust the experts at A2Z Appliance Service to provide reliable and efficient refrigerator repair services. Contact us today to schedule an appointment or learn more about our services.",
  };

  return (
    <div>
      <HeroSec imageUrl="/home/frizer.svg" title="Refrigerator Repair Service" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}

export async function generateMetadata() {
  return {
    title: "Refrigerator Repair Services | A2Z Appliance Service",
    description:
      "Need a fast fridge fix? Get same-day refrigerator repair from A2Z Appliance Service.We handle Sub-Zero, Samsung, LG & more. Call now!",
    keywords:"Refrigerator repair,Fridge repair near me,Refrigerator not cooling,Same-day refrigerator repair,Sub-Zero refrigerator repair"
    };
}
