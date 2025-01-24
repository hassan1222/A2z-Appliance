import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {

  const data = {
    title: "Dishwasher Repair Service",
    description:
      "Welcome to A2Z Appliance Service, your trusted choice for the repair of your dishwasher. With years of experience and a team of skilled technicians, we are committed to ensure your dishwasher operates efficiently and reliably.",
    subtitle: "Our Dishwasher and Range Repair Services Include:",
    listItems: [
      "Diagnostic Services: Using advanced diagnostic tools, we quickly identify issues such as improper cleaning, leaks, or unusual noises, ensuring an accurate and prompt solution for your dishwasher problems.",
      "Comprehensive Repairs: From fixing clogged drains to repairing damaged seals and malfunctioning pumps, we handle all types and brands of dishwashers with precision and care.",
      "Preventive Maintenance: Keep your dishwasher in good running condition with our maintenance services, including cleaning filters, inspecting seals, ensuring optimal water flow, and proper draining to prevent breakdowns.",
      "Professional Service: Our courteous and knowledgeable technicians are dedicated to delivering high-quality service, ensuring your complete satisfaction.",
    ],
    highlightText:
      "Trust A2Z Appliance Service to restore your dishwasher's performance and keep your kitchen running smoothly. Contact us today to schedule a repair or learn more about our services.",
  };
  

  return (
    <div>
      <HeroSec imageUrl="/home/dishwasher.svg" title="Dishwasher Repair Service" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "Dishwasher Repair Service | A2Z Appliance Service",
    description:
      "Leaky or noisy dishwasher? A2Z offers fast, professional dishwasher repair. We service Bosch, Miele, and all major brands in VA, MD, & DC!",
    keywords:"Dishwasher repair, Dishwasher repair near me, Dishwasher not draining, Bosch dishwasher repair, Miele dishwasher repair"
    };
}
