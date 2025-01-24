import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {

  const data = {
    title: "All high-end American & European Appliances",
    description:
      "Welcome to A2Z Appliance Service, your premier destination for expert repair services for all high-end American and European appliances. With years of experience and a team of trained technicians, we specialize in servicing a wide range of top-of-the-line appliances from leading brands such as Sub-Zero, Thermador, Bosch, LG, Samsung, Wolf, Miele, Viking, and more.",
    subtitle: "Our Services for High-End American and European Appliances:",
    listItems: [
      "Diagnostic Services: Our technicians are trained to diagnose and troubleshoot issues with all types of high-end appliances, including refrigerators, ovens, cooktops, dishwashers, washing machines, dryers, and more. We use advanced diagnostic tools and techniques to quickly identify the root cause of the problem and provide accurate solutions.",
      "Comprehensive Repairs: From repairing complex refrigeration systems to troubleshooting sophisticated electronic controls, our team has the expertise to handle the most challenging repairs for high-end appliances. We use only genuine replacement parts sourced directly from manufacturers to ensure the quality and reliability.",
      "Preventive Maintenance: In addition to repairs, we offer preventive maintenance services to help extend the lifespan of your high-end appliances and prevent future issues. Our maintenance services include cleaning coils, inspecting seals and gaskets, lubricating moving parts, and performing tune-ups to keep your appliances running smoothly.",
      "Professional Service: At A2Z Appliance Service, we are committed to providing professional and courteous service to every customer. Our technicians are knowledgeable, experienced, and dedicated to delivering exceptional technical service from start to finish.",
    ],
    highlightText:
      "Don’t trust your high-end appliances to just anyone. Trust the experts at A2Z Appliance Service to provide reliable and efficient repair solutions for all your high-end American and European appliances. Contact us today to schedule a service appointment or learn more about our repair services.",
  };
  

  return (
    <div>
      <HeroSec imageUrl="/home/appliance.svg" title="All high-end American & European Appliances" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "High-End Appliance Repair | A2Z Appliance Service",
    description:
      "A2Z specializes in high-end American & European appliance repairs. Trust us for Sub-Zero, Thermador, Bosch, Miele, LG, Samsung & more.",
    keywords:"High-end appliance repair, European appliance repair, Sub-Zero repair service, Thermador appliance repair, Bosch appliance repair"
    };
}
