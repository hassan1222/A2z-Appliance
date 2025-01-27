import React from 'react';
import HeroSec from '@/components/common/HeroSec';
import ServiceContent from '@/components/common/ServiceContent';
import ReviewSection from '@/components/common/ReviewSection';
import FAQ from '@/components/common/FAQ';
import faqData from '../../faqs/faqData'

export default function page() {
  const data = {
    title: "Refrigerator Repair Services",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
          A broken fridge isn’t just annoying—it can quickly lead to spoiled food, 
          wasted money, and stress. But don’t worry, we’re here to help! At <strong>A2Z Appliance 
          Service</strong>, we know how important your refrigerator is to your daily routine. 
          Whether it’s not cooling properly, making weird noises, or leaking, 
          we’ve seen it all and know how to fix it. Serving our neighbors 
          in <strong>Northern Virginia, Maryland, and Washington DC</strong>, we’re all about 
          fast, <strong>reliable repairs</strong> to get your fridge back on track. Let us take the 
          hassle off your plate!
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          Our expert technicians handle all major brands like Sub-Zero, Samsung, 
          and LG, ensuring your fridge gets the care it deserves. Call us today and 
          get <strong>same-day service</strong> to bring your fridge back to life!{" "}
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Common Refrigerator Problems We Fix
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            America is your refrigerator acting up? Here are some of the most 
            common issues we tackle every day:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Fridge Not Cooling:</strong> Warm fridge? This is one of the most frequent (and frustrating) problems we solve.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Excessive Frost/Ice Build-Up:</strong> Tired of scraping ice? Let us handle the root cause.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Strange Noises or Vibrations:</strong> Unusual sounds could mean a failing motor or compressor.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Leaking Water:</strong> We&apos;ll pinpoint and fix the leak whether it’s a clogged drain or a damaged gasket.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Faulty Ice Maker or Dispenser:</strong> We’ll repair or replace malfunctioning ice makers and water dispensers.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Our Repair Process
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            At <strong>A2Z Appliance Service</strong>, we make fridge repairs easy and stress-free:
          </p>
          <ul className="space-y-4 list-decimal ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Quick Diagnosis:</strong> Our skilled technicians arrive on time and are fully equipped to diagnose the issue.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Expert Repairs:</strong> We handle all repairs precisely, using top-quality parts to fix any problem.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Same-Day Service:</strong> Need it done fast? We’re here to deliver same-day solutions.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Guaranteed Work:</strong> All parts and labor come with a warranty for your peace of mind.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            We specialize in high-end and popular brands like Sub-Zero, Samsung, LG, and more. Trust us to get it right the first time!
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Red, White & Repair, Why A2Z is America’s Choice!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Here’s why homeowners across VA, MD, and DC trust <strong>A2Z Appliance Service</strong> for refrigerator repairs:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Fast Turnaround:</strong> Same-day service means no waiting around.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Certified Technicians:</strong> We’re trained to repair all major brands, including premium models.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Senior & Military Discounts:</strong> Supporting our community with special pricing
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Local Coverage:</strong> Serving Northern Virginia, Maryland, and Washington DC neighborhoods.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Frequently Asked Questions
          </h2>
          <h3 className="text-xl font-medium text-primary ">
            How do I know if my fridge needs professional repair?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            If your fridge isn’t cooling, making strange noises, or showing leaks, it’s time to call a professional. Ignoring the issue could lead to bigger (and more expensive) problems.
          </p>
          <h3 className="text-xl font-medium text-primary ">
            Do you offer emergency or weekend refrigerator repair?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            Yes! We offer emergency and weekend services to ensure your fridge is back in working order when needed.
          </p>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Service Areas
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            We proudly serve homes across <strong>Northern Virginia, Maryland</strong>, and <strong>Washington DC</strong>, including:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">Fairfax</li>
            <li className="text-gray-700 text-base leading-relaxed">Alexandria</li>
            <li className="text-gray-700 text-base leading-relaxed">Bethesda</li>
            <li className="text-gray-700 text-base leading-relaxed">Rockville</li>
            <li className="text-gray-700 text-base leading-relaxed">Washington DC</li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            Wherever you are, we’re just a call away for <strong>refrigerator repair</strong>.
          </p>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Ready for Expert Refrigerator Repair?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Don’t let a broken fridge ruin your day! Call <strong>A2Z Appliance Service</strong> now for <strong>same-day refrigerator repair</strong> or click below to request service online.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            <strong>Call Now</strong> or <strong>Request Service Online</strong>
          </p>
        </div>
      </>
    ),
  };

  return (
    <div>
      <HeroSec imageUrl="/home/frizer.svg" title="Refrigerator Repair Service" subtitle="We Fix all Brands, From A to Z!" />
      <ServiceContent {...data} />
      <ReviewSection/>
      <FAQ faqData={faqData.refrigeratorRepair} />
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: "Refrigerator Repair Services | A2Z Appliance Service",
    description:
      "Need a fast fridge fix? Get same-day refrigerator repair from A2Z Appliance Service. We handle Sub-Zero, Samsung, LG & more. Call now!",
    keywords: "Refrigerator repair, Fridge repair near me, Refrigerator not cooling, Same-day refrigerator repair, Sub-Zero refrigerator repair",
  };
}
