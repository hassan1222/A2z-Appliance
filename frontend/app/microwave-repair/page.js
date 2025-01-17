import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {

  const data = {
    title: "Microwave Repair Service",
    description: "Our technicians are trained to repair your microwave right the first time.",
    subtitle: "Our Microwave Repair Services Include:",
    listItems: [
      "Diagnostic Services: We quickly identify issues like malfunctioning door latches, control panel errors, or uneven heating to ensure your microwave works safely and efficiently.",
      "Comprehensive Repairs: Whether it’s a broken turntable, a faulty magnetron, or a door issue, our experts repair all types and brands of microwaves with full confidence.",
      "Replacement Parts: Using only genuine parts, we replace key components like door switches, magnetrons, or control boards to ensure optimum performance.",
      "Preventive Maintenance: Extend the life of your microwave with our maintenance services, including cleaning internal components, inspecting electrical connections, and addressing wear and tear to ensure longevity.",
    ],
    highlightText:
      "Count on A2Z Appliance Service for professional repair of your microwave.",
  };
  

  return (
    <div>
      <HeroSec imageUrl="/home/oven2.png" title="Microwave Repair Service" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}
