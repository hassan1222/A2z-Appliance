import React from 'react';
import HeroSec from '@/components/common/HeroSec';
import ServiceContent from '@/components/common/ServiceContent';
import ReviewSection from '@/components/common/ReviewSection';
import FAQ from '@/components/common/FAQ';
import faqData from '../../faqs/faqData'

export default function page() {
  const data = {
    title: "Gas/Electric Ranges and Wall Ovens Repair Services",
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
            Frequently Asked Questions
          </h2>
          <h3 className="text-xl font-medium text-primary">
            How do I know if my oven’s heating element is broken?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            If your oven is not reaching the desired temperature or cooking unevenly, it’s a sign that the heating element may need replacement. We can quickly identify and fix the problem!
          </p>
          <h3 className="text-xl font-medium text-primary">
            Are gas stove repairs safe to do myself?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            Gas appliances require special care. Always hire a professional—our team is trained to handle gas safely and efficiently.
          </p>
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

  const reviewIndices = [95, 96];  

  return (
    <div>
      <HeroSec imageUrl="/home/electric.svg" title="Gas/Electric Ranges and Wall Ovens Repair Services" subtitle="We Fix all Brands, From A to Z!" />
      <ServiceContent {...data} />
      <ReviewSection reviewIndices={reviewIndices} />
      <FAQ faqData={faqData.refrigeratorRepair} />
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
