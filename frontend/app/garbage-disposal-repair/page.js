import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'
import FAQ from '@/components/common/FAQ';
import ReviewSection from '@/components/common/ReviewSection';
import faqData from '../../faqs/faqData' 
import Reviews from "@/components/home/Reviews";


export default function page() {

  const data = {
    title: "Quick Garbage Disposal Repair in VA, MD & DC",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
        A functioning garbage disposal is essential to maintaining a clean and efficient kitchen. When it breaks down, you’re left with clogs, odors, and a disrupted routine. Don’t let a malfunctioning disposal ruin your day! At <strong>A2Z Appliance Service</strong>, we’re proud to offer <strong>same-day garbage disposal repairs</strong> across <strong>Virginia, Maryland, and Washington DC</strong> to help hardworking Americans like you get back on track.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
        Whether your disposal is jammed, leaking, or refusing to turn on, our expert technicians are here to provide fast, reliable service you can count on.
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
          Common Garbage Disposal Issues
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          Garbage disposals can face a variety of issues. Here are some of the most common problems we fix:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>AJamming:</strong> Stuck food or foreign objects preventing smooth operation.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Leaking:</strong> Water pooling under the sink caused by worn seals or loose connections.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Unusual Noises: </strong> Grinding, rattling, or humming sounds that signal internal damage.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Foul Odors:</strong> Lingering smells from trapped food particles.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Electrical Malfunctions:</strong> Disposal won’t power on or repeatedly trips the breaker.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Our Repair Approach
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          At <strong>A2Z Appliance Service</strong>,  we take pride in our thorough and safe repair process:
          </p>
          <ul className="space-y-4 list-decimal ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Comprehensive Assessment:</strong> We inspect your garbage disposal for clogs, electrical issues, and wear.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Jam Removal & Repairs: </strong> We safely clear obstructions and replace worn-out parts.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Leak Fixes:</strong> Whether it’s a seal or a loose pipe, we ensure your disposal is leak-free.

            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Safety First:</strong>  Our technicians handle all electrical repairs with precision to protect your home.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          With our focus on <strong>quality workmanship</strong> and <strong>genuine parts</strong>, you can trust us to keep your kitchen running smoothly.
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Why Choose A2Z?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          At A2Z Appliance Service, we’re proud to serve our local communities with dependable and patriotic values. Here’s why homeowners trust us: 
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Fast & Friendly Service:</strong>  We’re committed to <strong>same-day repairs</strong>, so you’re never stuck with a broken disposal for long.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Experienced Technicians:</strong> Our team is trained to fix all major garbage disposal brands with precision.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Guaranteed Repairs: </strong> We stand by our work with warranties on parts and labor.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Local Coverage:</strong> Proudly serving <strong>Northern Virginia, Maryland, and Washington DC</strong> the heart of America’s workforce.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
          Stop the Leak—Schedule Garbage Disposal Repair Today!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Why wait? Get your kitchen back in order with A2Z’s  <strong>expert garbage disposal repair services</strong>.
          </p> 
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Call us now for same-day service or click below to book online.
          </p> 
        </div>
      </>
    ),};
  
    const reviews = [
      {
        id: 1,
        description: "Charles and Quresh came out and replaced my disposal in record time.",
    name: "Stephine A.",
    location: "Alexandria, VA",
        rating: 5.0,
        date: "7/4/2015",
      },{
      id: 2,
      description: "when they came to fix the garabge disposal they were very nice and got it done very quick and i would recommend to my friends thanks",
    name: "Don K.",
    location: "Fairfax, VA",
        rating: 5.0,
        date: "4/15/2010",
      },
      {
        id: 3,
        description: "Fast respose and great work.",
    name: "Fletcher D.",
    location: "Fairfax, VA",
        rating: 5.0,
        date: "3/9/2010",
      },
      {
        id: 4,
        description: "Very fast, professional. Very good job!!!!",
        name: "David D.",
        location: "Alexandria, VA",
        rating: 5.0,
        date: "2/23/2010",
      },
      {
        id: 5,
        description: "very thorough, on time. did a good job",
    name: "Kerry F.",
    location: "Chevy Chase, MD",
        rating: 5.0,
        date: "2/3/2010",
      },
    ];

    const reviewIndices = [205, 8];

  return (
    <div>
      <HeroSec imageUrl="/home/garbage-disposal.webp" title="Garbage Disposal Repair | A2Z Appliance Service" subtitle="Garbage disposal repair"/>
      <ServiceContent {...data}/>
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.garbageDisposalRepair} />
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
