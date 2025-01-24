import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {
    const data = {
        title: "Washer and Dryer Repair",
        description:
          "Welcome to A2Z Appliance Service, your trusted source for expert repair services for dryers and washers. With decades of experience and a team of skilled technicians, we are dedicated to providing reliable and efficient repair solutions to keep your laundry running smoothly and efficiently.",
        subtitle: "Our Washer and Dryer Repair Services:",
        listItems: [
          "Diagnostic Services: Our technicians are trained to diagnose and troubleshoot a wide range of issues with dryers and washers. Whether it’s a dryer not heating properly or a washer not draining, we’ll quickly identify the root cause of the problem.",
          "Comprehensive Repairs: From replacing faulty heating elements and belts in dryers to fixing pump and motor issues in washers, our team has the expertise to repair all types and brands of dryers and washers. We use only genuine replacement parts to ensure quality and longevity.",
          "Preventive Maintenance: In addition to repairs, we offer preventive maintenance services to help extend the life of your dryer and washer and prevent future issues. Our technicians are trained to clean the dryers and washers periodically to ensure their longevity.",
          "Professional Service: At A2Z Appliance Service, we prioritize professionalism and integrity in every service we provide. Our technicians are courteous, highly knowledgeable, and committed to delivering exceptional professionalism.",
        ],
        highlightText:
          "Don’t let appliance issues disrupt your laundry routine. Trust the experts at A2Z Appliance Service to provide reliable and efficient repair solutions for your dryers and washers. Contact us today to schedule a service appointment or learn more about our repair services.",
      };

  return (
    <div>
      <HeroSec imageUrl="/home/washer.svg" title="Washer & Dryer Repair Services" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}

export async function generateMetadata() {
  return {
    title: "Washer & Dryer Repair | A2Z Appliance Service",
    description:
      "Extend the life of your laundry appliances with A2Z’s same-day washer & dryer repair. We fix LG, Samsung, and all major brands. Call now!",
    keywords:"Washer and dryer repair,Washing machine repair,Dryer repair near me,Washer not spinning,Dryer not heating"
    };
}
