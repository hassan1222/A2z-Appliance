import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'

export default function page() {

  const data = {
    title: "Heating and Air Conditioning Systems Repair",
    description:
      "Welcome to A2Z Appliance Service, your trusted partner for all your heating and air conditioning system repair needs. With years of experience and a team of certified technicians, we are committed in providing reliable and efficient repair services to keep your home comfortable year-round.",
    subtitle: "Our Heating and Air Conditioning System Repair Services Include:",
    listItems: [
      "Diagnostic Services: Our technicians are trained to diagnose and troubleshoot a wide range of issues with heating and air conditioning systems, including uneven heating or cooling, strange noises, and reduced airflow.",
      "Comprehensive Repairs: Whether it’s a faulty thermostat, a worn-out blower motor, or a refrigerant leak, our team has the expertise to repair all types and brands of heating and air conditioning systems promptly and effectively.",
      "Replacement Parts: We use only genuine replacement parts to ensure the quality and longevity of our repairs. From motors and capacitors to compressors and heat exchangers, we have access to a wide range of parts to quickly restore your system to optimal working conditions.",
      "Preventive Maintenance: In addition to repairs, we offer preventive maintenance services to help extend the life of your heating and air conditioning system and prevent future issues. Our maintenance services include cleaning condenser coils, changing filters, calibration, and tuning of the system.",
    ],
    highlightText:
      "Don’t let a malfunctioning heating or air conditioning system disrupt your comfort. Trust the experts at A2Z Appliance Service to provide reliable and efficient repair services. Contact us today to schedule an appointment or learn more about our services.",
  };

  return (
    <div>
      <HeroSec imageUrl="/home/heating.svg" title="Heating and Air Conditioning Systems Repair" subtitle="We Fix all Brands, From A to Z!"/>
      <ServiceContent {...data}/>
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "Heating & Air Conditioning Repair | A2Z Appliance Service",
    description:
      "Stay comfortable year-round with A2Z’s HVAC repairs. From AC tune-ups to furnace fixes, we offer same-day service in Northern VA, MD, & DC.",
    keywords:"HVAC repair, Heating and air conditioning repair, AC repair near me, Furnace repair, HVAC maintenance"
    };
}
