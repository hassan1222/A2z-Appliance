import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'
import FAQ from '@/components/common/FAQ';
import ReviewSection from '@/components/common/ReviewSection';
import faqData from '../../faqs/faqData';
import Reviews from "@/components/home/Reviews";


export default function page() {

  const data = {
    title: "Dishwasher Repair Service That VA, MD & DC Can Count On!",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
        A broken dishwasher can bring your kitchen routine to a halt. Nobody wants to spend hours handwashing dishes, especially when your dishwasher should be doing the heavy lifting. At <strong>A2Z Appliance Service</strong>, we understand how essential this appliance is to your daily life. That’s why we offer <strong>fast, reliable, same-day dishwasher repair services</strong> across <strong>Northern Virginia, Maryland, and Washington DC</strong>.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
        Our certified technicians have the expertise to handle all major brands, including high-end models like <strong>Bosch</strong> and <strong>Miele</strong>, so your dishwasher will be back in action in no time.
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
          Top Dishwasher Woes We Resolve!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          Dealing with dishwasher issues? These are the most frequent problems we solve:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Not Draining / Standing Water:</strong> Stuck with a pool at the bottom? We’ll clear it out and fix the problem.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Leaks and Puddles:</strong> If your dishwasher’s creating puddles, we’ll find the source and seal it up.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Strange Noises:</strong> Grinding, buzzing, or rattling sounds? That’s not normal—let us fix it.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Poor Cleaning Results / Residue:</strong> If your dishes aren’t coming out sparkling clean, we’ll tackle the root cause.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Error Codes on Digital Models:</strong> Confused by error messages? We’ll decode them and resolve the issue.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Our Repair Approach
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          At <strong>A2Z Appliance Service</strong>, we make the repair process as smooth as possible:
          </p>
          <ul className="space-y-4 list-decimal ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Thorough Diagnosis:</strong> From pumps and filters to seals and valves, we’ll check every component.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Brand Expertise:</strong> We specialize in premium brands like Bosch, Miele, and more.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Top-Quality Parts:</strong> We use <strong>OEM (Original Equipment Manufacturer) parts</strong> to ensure lasting repairs.

            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Fast Repairs:</strong>  Our goal is to get your dishwasher running like new in no time.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Why Choose A2Z for Dishwasher Repairs?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          What makes us truly unique? 
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Fast, Reliable Service:</strong>  Same-day and next-day appointments are available.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Certified for European Brands: </strong>  Experts in high-end models like Bosch and Miele.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Affordable Options:</strong>  Discounts for seniors and military personnel.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Service You Can Count On:</strong>  Trusted by homeowners across VA, MD, and DC.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
          Revive Your Dishwasher Today—Contact Us Now for a Quick Fix!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Don’t let a broken dishwasher disrupt your life. Call <strong>A2Z Appliance Service</strong> now for <strong>same-day service</strong>, or click below to schedule a repair online!
          </p> 
        </div>
      </>
    ),
  };
  
  const reviews = [
    {
      id: 1,
      description: "I had a dishwasher that was not functioning properly and needed to be examined. Not a big job, but my experience with A2Z was great. A2Z called me immediately after I submitted my request. The booking agent was friendly and courteous. The booking agent was was also very communicative about where the technician was and what time they would be by home. The Repair Technician (Farid), was also very professional and courteous. Farid did not push a repair on me, rather he walked me through the estimated cost for the two parts and the labor and we agreed that given the age of the machine it was probably not cost effective to repair the machine. The cost for the service call was very reasonable.",
      name: "Bennett G.",
      location: "Bethesda, MD",
      rating: 5.0,
      date: "11/5/2014",
    },{
    id: 2,
    description: "Called me when they were on there way to my apartment and waited for me to arrive as I was caught in traffic. diagnosed the problem right away and proceded to repair the dishwasher in record time. Worked efficiently and cleaned up afterwards.",
    name: "Fernand E.",
    location: "Arlington, VA",
      rating: 5.0,
      date: "9/5/2013",
    },
    {
      id: 3,
      description: "Called me within minutes of me pressing Submit button on Service Magic site. Came next day and fixed my dishwasher in under one hours. First class company and friendly too.",
    name: "Stephen M.",
    location: "Silver Spring, MD",
      rating: 5.0,
      date: "5/11/2010",
    },
    {
      id: 4,
      description: "We had some issues with communication concerning appointment times, but overall the service was quite good. Appointment times were not respected, but once we were able to connect all went well. The machine was fixed at a low cost, it was left working well, the work area was left cleaner than before he began and the gentleman was courteous. The communications issues were tolerable in order to get my dishwasher working.",
    name: "Carole S.",
    location: "Burke, VA",
      rating: 5.0,
      date: "10/15/2009",
    },
    {
      id: 5,
      description: "Needed dishwasher repair and refrigerator diagnosis. Our technician was prompt and called before he came to my home as well as courteous and very personable. I felt at ease with him and safe. He was professional in his work and tidied up the floor and countertop after his work. He gave me options and quoted reasonable costs to me. Never did I feel like he was dishonest. He repaired my refrigerator and attempted to buy me time with the dishwasher which was, unfortunately, a lost cause. I would highly reccommend this company for services needed. They are family oriented and hard working. A2Z gets my housekeeping seal of approval.",
    name: "Deb S.",
    location: "Clifton, VA",
      rating: 5.0,
      date: "8/26/2009",
    },
  ];

  const reviewIndices = [205, 206];
  return (
    <div>
      <HeroSec imageUrl="/home/Dishwasher.webp" title="Dishwasher Repair Service Done Right | Powered by A2Z" subtitle="Dishwasher repair"/>
      <ServiceContent {...data}/>
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.dishwashersRepair} />
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "Dishwasher Repair Service | A2Z Appliance Service",
    description:
      "Leaky or noisy dishwasher? A2Z offers fast, professional dishwasher repair. We service Bosch, Miele, and all major brands in VA, MD, & DC!",
    keywords:"Dishwasher repair, Dishwasher repair near me, Dishwasher not draining, Bosch dishwasher repair, Miele dishwasher repair"
    };
}
