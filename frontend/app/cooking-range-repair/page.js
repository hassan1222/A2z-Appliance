import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {
  const data = {
    title: "Gas/Electric Ranges and Wall Ovens Repair Services",
    description:
      "At A2Z Appliance Service, we specialize in cooking ranges and wall ovens repair to keep your kitchen functioning seamlessly. Our experienced technicians are ready to address any issue, ensuring your ranges/ovens operates at its best.",
    subtitle: "Our Gas/Electric Ranges and Wall Ovens Repair Services Include:",
    listItems: [
      "Diagnostic Services: We use state-of-the-art test equipment to identify problems such as uneven heating, burner ignition issues, or control panel malfunctions, providing precise solutions for your range.",
      "Comprehensive Repairs: From fixing faulty burners and igniters to addressing electrical or gas-related issues, we provide effective repairs for all types and brands of cooking ranges.",
      "Preventive Maintenance: Extend the life of your range with our maintenance services, including cleaning burners, inspecting connections, and performing tune-ups to ensure consistent performance.",
      "Professional Service: Our team is committed in providing professional, courteous, and efficient service, ensuring your entire satisfaction.",
    ],
    highlightText:
      "Let A2Z Appliance Service handle your cooking range repairs with expertise and care. Schedule a service appointment today and enjoy hassle-free cooking experiences.",
  };

  return (
    <div>
      <HeroSec imageUrl="/home/electric.svg" title="Gas/Electric Ranges and Wall Ovens Repair Services" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}

export async function generateMetadata() {
  return {
    title: "Range & Wall Oven Repair | A2Z Appliance Service",
    description:
      "A2Z Appliance Service provides fast same-day repair for refrigerators, washers, dryers, HVAC & more across Northern VA, MD, and DC. Call now!",
    keywords:"Oven repair,Gas range repair,Electric range repair,Wall oven repair,Oven not heating"
    };
}
