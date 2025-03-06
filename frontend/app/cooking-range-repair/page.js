import React from 'react';
import HeroSec from '@/components/common/HeroSec';
import ServiceContent from '@/components/common/ServiceContent';
import ReviewSection from '@/components/common/ReviewSection';
import FAQ from '@/components/common/FAQ';
import faqData from '../../faqs/faqData'
import Reviews from '@/components/home/Reviews';

export default function page() {
  const data = {
    title: "Expert Gas & Electric Range and Wall Oven Repair",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
          Your kitchen is the heart of your home, and a malfunctioning stove or oven can throw off your
          daily routine. At <strong>A2Z Appliance Service</strong>, we understand the importance of a fully functioning
          range or wall oven for your family meals. That’s why we offer <strong>same-day repairs</strong> across <strong>Virginia,
          Maryland, and Washington DC</strong>, with <strong>pride in serving our American communities</strong>.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          Whether you have a gas range, electric stove, or built-in wall oven, our <strong>expert technicians</strong>
          are here to ensure you’re cooking with ease. Don’t let appliance problems disrupt your family
          dinners—<strong>trust A2Z to get you back on track</strong> quickly and reliably!
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Common Range & Oven Issues
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Here are some of the most common problems we fix for our fellow Americans:
          </p>
          <ul className="space-y-4 list-disc ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Oven Not Heating or Maintaining Temperature:</strong> You deserve evenly cooked meals!
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Gas Burner Ignition Issues:</strong> We ensure a quick, safe flame for your stove.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Electric Range Element Malfunctions:</strong> We’ll restore that full cooking power.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Digital Displays & Error Codes:</strong> Don’t let technology leave you in the dark—we’ll clear it up!
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Our Repair & Maintenance Approach
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            At <strong>A2Z Appliance Service</strong>, we take pride in our thorough approach to repairing your gas or electric range and wall oven:
          </p>
          <ul className="space-y-4 list-decimal ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Diagnosis:</strong> Our technicians perform a complete check to identify the root cause of the issue.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Part Replacement:</strong> We use only <strong>OEM parts</strong> to maintain your appliance’s integrity.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Safety Checks:</strong> We always prioritize safety, especially for gas appliances.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Expert Service:</strong> We’re trained in both gas and electric systems, and we understand brands like <strong>Thermador, Bosch,</strong> and <strong>GE</strong>.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Why Choose A2Z?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Why trust A2Z? Because we’re committed to providing <strong>fast, reliable service</strong> and bringing back your kitchen’s heart with pride:
          </p>
          <ul className="space-y-4 list-disc ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Trained Experts:</strong> Our technicians are skilled in repairing premium American and European brands.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>OEM Parts:</strong> We’ve worked with high-end appliances for years, so no problem is too complex for us.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Affordable, Transparent Pricing:</strong> We back our repairs with warranties on both parts and labor.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Patriotic Service:</strong> Proudly serving our <strong>neighbors</strong> in Virginia, Maryland, and Washington DC.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Ready to Cook Again? Schedule Your Range/Oven Repair!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Let’s get you back to cooking your favorite meals! <strong>A2Z Appliance Service</strong> is here to help with fast, professional repairs. Call now for same-day service or book online today.
          </p>
        </div>
      </>
    )
  };

  const reviews = [
    {
      id: 1,
      description: "Great follow up before the appointment and detailed explanation of charges",
    name: "Satish K.",
    location: "Reston, VA",
      rating: 5.0,
      date: "5/26/2015",
    },{
    id: 2,
    description: "Repairs are always more expensive than we expect or want them to be. That said, the work was done efficiently, the technicians were friendly and quite knowledgeable, and now my oven is working fine again. So, yes, it was more money than I wanted to spend, but the job was done quickly and right -- would have cost a lot more if I had had to replace the stove.",
    name: "Janice R.",
    location: "Washington, DC",
      rating: 5.0,
      date: "1/26/2015",
    },
    {
      id: 3,
      description: "One appliance was not able to be repaired but, they cleaned the vent for the new appliance to come later. I asked about another fixture I needed. They promptly checked for the model number called it in and placed the order. They came back the next week and installed it. Very pleased with the work and now I have a new stove top. Thanks.",
    name: "Norma H.",
    location: "Washington, DC",
      rating: 5.0,
      date: "3/28/2014",
    },
    {
      id: 4,
      description: "This is a wonderful service, prompt, courteous and neat!!",
    name: "Madeline R.",
    location: "Washington, DC",
      rating: 5.0,
      date: "4/13/2015",
    },
    {
      id: 5,
      description: "The work was done on time and professionally.",
    name: "Marcus T.",
    location: "Washington, DC",
      rating: 5.0,
      date: "2/27/2015",
    },
  ];

  const reviewIndices = [9, 10];  

  return (
    <div>
      <HeroSec imageUrl="/home/Electric_Stove.webp" title="Gas/Electric Ranges and Wall Ovens Repair Services" subtitle="Gas range repair" />
      <ServiceContent {...data} />
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.ovenRepair} />
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: "Range & Wall Oven Repair | A2Z Appliance Service",
    description:
      "A2Z Appliance Service provides fast same-day repair for refrigerators, washers, dryers, HVAC & more across Northern VA, MD, and DC. Call now!",
    keywords: "Oven repair,Gas range repair,Electric range repair,Wall oven repair,Oven not heating"
  };
}
