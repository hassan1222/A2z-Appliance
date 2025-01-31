import React from 'react';
import HeroSec from '@/components/common/HeroSec';
import ServiceContent from '@/components/common/ServiceContent';
import ReviewSection from '@/components/common/ReviewSection';
import FAQ from '@/components/common/FAQ';
import faqData from '../../faqs/faqData';
import Reviews from "@/components/home/Reviews";


export default function page() {
  const data = {
    title: "Serving VA, MD & DC with Honest, Reliable Fridge Repair Service!",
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
              <strong>Senior & Military Discounts:</strong> Supporting our community with special pricing.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Local Coverage:</strong> Serving Northern Virginia, Maryland, and Washington DC neighborhoods.
            </li>
          </ul>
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
        <div className="mt-8 to-white w-full">
          <h2 className="text-xl font-medium text-primary my-4">
            Ready for Expert Refrigerator Repair?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Don’t let a broken fridge ruin your day! Call <strong>A2Z Appliance Service</strong> now for <strong>same-day refrigerator repair</strong> or click below to request service online.
          </p>
        </div>
      </>
    ),
  };

  const reviews = [
    {
      id: 1,
      description: "Extremely prompt and showed up when they said. Kept me informed of what was going on. I am an absentee landlord. Told me that they would email me a receipt. I've not received it yet, work was done yesterday late afternoon. It was determined that the refrig. was not repairable and I was told I needed to buy a new one. A photo of the situation was sent to me. I had a little difficulty with understanding the phone conversations due to accents. Thought the service charge was very reasonable.",
    name: "Carol B.",
    location: "Herndon, VA",
    rating: 5,
    date: "8/8/2015",
    },{
    id: 2,
    description: "He came om a Sunday to repair a refrigerator that was above 50 degrees F.",
      name: "Victor H.",
      location: "Washington, DC",
      rating: 5.0,
      date: "1/7/2015",
    },
    {
      id: 3,
      description: "Que called immediately and got my refrigerator up and running ASAP!",
      name: "Jeannie C.",
    location: "Reston, VA",
      rating: 5.0,
      date: "11/4/2014",
    },
    {
      id: 4,
      description : "Technicians were extremely courteous and knowledgeable. They diagnosed my refrigerator problem right away, ordered the part, and had my refrigerator fixed in 48 hours. Would definitely do business with A2Z Appliances again!",
      name: "Nick O.",
      location: "Woodbridge, VA",
      rating: 5.0,
      date : "4/16/2014",
    },
    {
      id: 5,
      description: "My freezer kept frosting up. They came out the same day and fixed it in about 45 minutes and it's been fine ever since!",
      name: "Mary S.",
      location: "Springfield, VA",
      rating: 5.0,
      date: "1/12/2014",
    },
  ];

  const reviewIndices = [1, 2];
  return (
    <div>
      <HeroSec imageUrl="/home/Refridgerator.webp" title="Fast Refrigerator Repair Service | A2Z Appliance Experts" subtitle="Refrigerator repair" />
      <ServiceContent {...data} />
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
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
