import React from "react";
import HeroSec from "@/components/common/HeroSec";
import ServiceContent from "@/components/common/ServiceContent";
import ReviewSection from "@/components/common/ReviewSection";
import FAQ from "@/components/common/FAQ";
import faqData from '../../faqs/faqData' 
import Reviews from "@/components/home/Reviews";

export default function page() {
  const data = {
    title: "Professional Washer and Dryer Repair in VA, MD & DC",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
          When your washer or dryer breaks down, laundry piles up fast—and so
          does the frustration. Don’t let a faulty appliance throw your routine
          into chaos. At <strong>A2Z Appliance Service</strong>, we bring life back to your
          washer and dryer with expert repairs you can trust.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          From frustrating error codes to appliances that won't spin, drain,
          heat, or tumble, we have the expertise and experience to repair
          everything. Serving <strong>Northern Virginia, Maryland, and Washington DC!</strong>
          We’re here to bring that all-American efficiency with our <strong>same-day
          laundry service, so your gear is fresh and ready</strong> to rock in no time!
          Let’s get your laundry back on track and keep that patriotic spirit
          shining bright!{" "}
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Common Washer & Dryer Problems We Solve
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Here’s what we fix most often:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Washer Not Spinning/Draining:</strong> Clothes coming out soaked? We’ll get
              your washer spinning like new.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Dryer Not Heating or Tumbling:</strong> No heat? No tumble? No
              problem—we’ll sort it out fast.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Excessive Noise or Vibration:</strong> Your appliances shouldn’t sound like
              a rock concert. We’ll quiet the racket.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Error Codes:</strong> Confused by cryptic digital errors? We’ll decode them
              and fix the issue.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Our Hassle-Free Repair Process
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          At A2Z Appliance Service, we make fixing your washer or dryer a breeze:
          </p>
          <ul className="space-y-4 list-decimal ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Quick Diagnosis:</strong> We’ll inspect your appliance and identify the issue fast.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Expert Repairs:</strong> Our certified technicians are pros at fixing brands like LG, Samsung, Whirlpool, and more.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Same-Day Service:</strong> We understand the urgency, which is why we aim to fix most issues on the same day.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Guaranteed Quality:</strong> All parts and labor are backed by a warranty, so you can relax.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Reasons to Choose A2Z Appliance Service
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          Here’s what makes us the go-to choice for laundry appliance repairs:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Fast Appointments:</strong> We offer same-day or next-day service to fit your schedule.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Trusted Experts: </strong> Our certified technicians specialize in repairing all major washer and dryer brands.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Discounts That Care:</strong> Seniors and military personnel enjoy special savings.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Reliable Service Across VA, MD & DC:</strong> Wherever you are, we’ll be there.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
          Need Fast Washer or Dryer Repair?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Don’t waste time with a broken washer or dryer. Call <strong>A2Z Appliance Service</strong>A2Z Appliance Service now for <strong>same-day repairs</strong>, or click below to schedule a service online!
          </p>
        </div>
      </>
    ),
  };

  const reviews = [
    {
      id: 1,
      description: "Came the same day and changed the faulty heating coil in my dryer. Worked quickly and efficiently.",
    name: "Elizabeth D.",
    location: "Washington, DC",
    rating: 5.0,
    date: "7/9/2015",
    },{
    id: 2,
    description: "I don't give 5 stars but their service was good. They called me right away and scheduled a repairperson to be at my house the same day. He arrived as scheduled and repaired my washer. I am not sure how much a repair like this would normally cost but I recommend A2Z Appliance Repair and will call them again when I need this type of service.",
    name: "Barbara M.",
      location: "Woodbridge, VA",
      rating: 5.0,
      date: "2/12/2015",
    },
    {
      id: 3,
      description: "Very happy with the service, timeliness, and price. They responded to my request (almost immediately) and was at my house for repairs at the time agreed upon. They even called 15 min prior to let me know they were on the way. Once one site, they went straight to works, had all the knowledge and parts to repair my LG washer within about one hour. Very happy with the service.",
    name: "David L.",
    location: "Woodbridge, VA",
      rating: 5.0,
      date: "6/5/2014",
    },
    {
      id: 4,
      description: "The technician was knowledgeable and pleasant. He gave advice about what else I could do to make my dryer more efficient and last longer. He was polite and pleasant and I felt comfortable having him in the house. I thought the cost was high but I am on a very low budget and everything seems expensive to me!",
      name: "Joan L.",
      location: "Washington, DC",
      rating: 5.0,
      date: "5/19/2014",
    },
    {
      id: 5,
      description: "We replaced the agitator dogs on are washer because the clothes mover moved in both directions. But our machine still did not spin. About a minute after we used Home adviser, A2Z called and set up an appointment the next day. They were courteous and they knew exactly our problem and fixed it in ten minutes. They repla ced the transmission coupling. I will call them in the future for all my appliance needs. Thank you so much for having this service!",
    name: "Lynda H.",
    location: "Vienna, VA",
      rating: 5.0,
      date: "1/9/2014",
    },
  ];

  const reviewIndices = [8, 10];

  return (
    <div>
      <HeroSec
        imageUrl="/home/Washer.webp"
        title="Quick Washer & Dryer Repair | A2Z Appliance Service"
        subtitle="Washer and dryer repair"
      />
      <ServiceContent {...data} />
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.washerAndDryerRepair} />
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: "Washer & Dryer Repair | A2Z Appliance Service",
    description:
      "Extend the life of your laundry appliances with A2Z’s same-day washer & dryer repair. We fix LG, Samsung, and all major brands. Call now!",
    keywords:
      "Washer and dryer repair,Washing machine repair,Dryer repair near me,Washer not spinning,Dryer not heating",
  };
}
