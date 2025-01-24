import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {

  const data = {
    title: "Garbage Disposal Repair Services",
    description:
      "Welcome to A2Z Appliance Service, your trusted partner for all your garbage disposal repair/replacement needs. With years of experience and a team of trained technicians, we are dedicated to ensure your kitchen runs smoothly by keeping your garbage disposal in top running condition.",
    subtitle: "Our Garbage Disposal Repair Services Include:",
    listItems: [
      "Diagnostic Services: Our technicians expertly identify issues such as motor failures, electrical malfunctions, or clogs that hinder your garbage disposal’s performance.",
      "Comprehensive Repairs: From fixing jammed disposals to replacing damaged blades or motors, we provide effective repairs for all brands and types of garbage disposals.",
      "Replacement Parts: We use only genuine and high-quality parts to guarantee long-lasting results. Whether it’s blades, motors, or seals, we have the parts you need to restore your disposal in working condition.",
      "Preventive Maintenance: Keep your garbage disposal running efficiently with our maintenance services, which include cleaning, lubrication, and inspections for wear and tear to prevent future issues.",
    ],
    highlightText:
      "Trust A2Z Appliance Service for reliable and efficient garbage disposal repairs, ensuring your kitchen stays hassle-free.",
  };
  

  return (
    <div>
      <HeroSec imageUrl="/home/disposal.jpeg" title="Garbage Disposal Repair Services" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "Garbage Disposal Repair | A2Z Appliance Service",
    description:
      "Is your garbage disposal jammed or leaking? A2Z provides quick, same-day garbage disposal repair. Get expert help now in VA, MD, & DC!",
    keywords:"Garbage disposal repair,Garbage disposal clogged,Fix garbage disposal jam,Garbage disposal leaking,Garbage disposal replacement"
    };
}
