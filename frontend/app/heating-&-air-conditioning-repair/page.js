import React from "react";
import HeroSec from "@/components/common/HeroSec";
import ServiceContent from "@/components/common/ServiceContent";
import FAQ from "@/components/common/FAQ";
import ReviewSection from "@/components/common/ReviewSection";
import faqData from "../../faqs/faqData";
import Reviews from "@/components/home/Reviews";


export default function page() {

  const data = {
    title: "Expert HVAC Repair Services for VA, MD & DC Homes",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
          Is your air conditioner struggling to keep you cool in the summer
          heat? Or is your furnace leaving you shivering on cold winter nights?
          At <strong>A2Z Appliance Service</strong>, we understand how vital a
          well-functioning HVAC system is for your comfort. That’s why we’re
          here to help with{" "}
          <strong>quick, reliable heating and air conditioning repairs</strong>{" "}
          across{" "}
          <strong>Northern Virginia, Maryland, and Washington DC.</strong>
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          Whether it’s the middle of a heatwave or a chilly winter evening, our
          team of skilled technicians is ready to restore your comfort with the{" "}
          <strong>same-day service</strong> you can trust.
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Common HVAC Issues We Address
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            No matter what’s wrong with your heating or cooling system, we’ve
            seen it all! Here are the issues we handle most often:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>AC Not Cooling or Furnace Not Heating:</strong> Your home
              deserves the right temperature all year round.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Strange Odors or Noises:</strong> If your HVAC smells
              funky or sounds off, let us investigate.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Thermostat Malfunctions:</strong> Whether it’s
              unresponsive or inaccurate, we’ll get your thermostat back on
              track.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Leaking or Frozen Coils:</strong> These problems can lead
              to bigger issues if not addressed—call us now!
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Poor Airflow or Uneven Temperatures:</strong> We’ll ensure
              every corner of your home feels just right.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
            Revamping Your Repair & Maintenance Experience!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            When you call <strong>A2Z Appliance Service</strong>, you can count
            on a hassle-free experience:
          </p>
          <ul className="space-y-4 list-decimal ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>In-Depth Inspection:</strong> We thoroughly assess your
              HVAC system to find the root cause of the issue.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Expert Diagnosis:</strong> Our skilled technicians
              pinpoint the problem and explain it in plain language.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Quick Repairs:</strong> We come equipped with tools and
              parts to fix most problems on the spot.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Seasonal Tune-Ups:</strong> Regular maintenance keeps your
              system running smoothly and avoids costly breakdowns.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Looking for long-term peace of mind? Ask us about our affordable{" "}
            <strong>maintenance plans!</strong>
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
            Why Choose A2Z for HVAC Repairs?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            When it comes to heating and cooling, homeowners across VA, MD, and
            DC trust <strong>A2Z Appliance Service</strong> because:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>We’re Certified Pros:</strong> Our technicians are trained
              to handle all major HVAC brands and models.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Speed is Our Strength: </strong> Same-day and emergency
              service means you won’t be left waiting.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Guaranteed Quality:</strong> We back our work with
              warranties on both parts and labor.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Customer Care Matters:</strong> Seniors and military
              personnel enjoy special discounts as a thank-you.
            </li>
          </ul>
        </div>
        <div className="mt-8 ">
          <h2 className="text-xl font-medium text-primary my-4">
            Need Fast HVAC Repair? We’re Here to Help!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
            Don’t let a broken HVAC system ruin your day. Call{" "}
            <strong>A2Z Appliance Service</strong> now for{" "}
            <strong>same-day heating and cooling repairs</strong>, or click
            below to schedule an appointment online.
          </p>
        </div>
      </>
    ),
  };

  const reviews = [
    {
      id: 1,
      description: "Service Magic did terrific job setting us up with this vendor. A2Z arrived early, did a good job, at a very reasonable rate. The problem was fixed much more quickly than i expected.",
    name: "David G.",
    location: "Fairfax, VA",
      rating: 5.0,
      date: "7/14/2009",
    },{
    id: 2,
    description: "The technician was great. Explained what he was doing and why. The cost was stated up front and the technicians personality was awesome. I would recommend this company to my family and friends.",
    name: "Kevin B.",
    location: "Alexandria, VA",
      rating: 5.0,
      date: "6/27/2009",
    },
    {
      id: 3,
      description: "A2Z came directly in and diagnosed the problem and fixed it. A2Z stayed technician conducted himself in a professional manner during his visit to fix my appliance.",
    name: "Carol N.",
    location: "Washington, DC",
      rating: 5.0,
      date: "6/26/2009",
    },
    {
      id: 4,
      description: "Mr Quraish and his colleague did a great job. They called to confirm their appointment, were on-time, quickly identified the problem and quickly repaired the problem. They were very professional and very clean during their visit. I will use their services again and would recommend them to my friends.",
    name: "James T.",
    location: "Alexandria, VA",
      rating: 5.0,
      date: "6/11/2009",
    },
    {
      id: 5,
      description: "I am a building engineer and deal with contractors everyday and I can tell you with out a doubt that he is very professional and he understands great service and knows his trade very well. Thanks",
    name: "Barry D.",
    location: "Woodbridge, VA",
      rating: 5.0,
      date: "5/21/2009",
    },
  ];

  const reviewIndices = [8, 10];
  return (
    <div>
      <HeroSec
        imageUrl="/home/HVAC.webp"
        title="Expert HVAC Repair Services | A2Z Heating & Cooling Pros"
        subtitle="Heating and air conditioning repair"
      />
      <ServiceContent {...data} />
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.HVAC} />
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: "Heating & Air Conditioning Repair | A2Z Appliance Service",
    description:
      "Stay comfortable year-round with A2Z’s HVAC repairs. From AC tune-ups to furnace fixes, we offer same-day service in Northern VA, MD, & DC.",
    keywords:
      "HVAC repair, Heating and air conditioning repair, AC repair near me, Furnace repair, HVAC maintenance",
  };
}
