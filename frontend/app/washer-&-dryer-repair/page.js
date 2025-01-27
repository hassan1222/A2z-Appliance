import React from "react";
import HeroSec from "@/components/common/HeroSec";
import ServiceContent from "@/components/common/ServiceContent";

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
          Frequently Asked Questions
          </h2>
          <h3 className="text-xl font-medium text-primary ">
          How often should I clean my dryer lint filter?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Every load! A clean filter improves drying efficiency and reduces the risk of fires.
          </p>
          <h3 className="text-xl font-medium text-primary ">
          Is it better to repair or replace a broken washer/dryer?
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          In most cases, repairs are much cheaper than replacing your appliance. Call us, and we’ll help you decide based on the issue.
          </p>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
          Need Fast Washer or Dryer Repair?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Don’t waste time with a broken washer or dryer. Call <strong>A2Z Appliance Service</strong>A2Z Appliance Service now for <strong>same-day repairs</strong>, or click below to schedule a service online!
          </p>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Call now or book our services today!
          </p>
          
        </div>
      </>
    ),
  };

  return (
    <div>
      <HeroSec
        imageUrl="/home/washer.svg"
        title="Quick Washer & Dryer Repair | A2Z Appliance Service"
        subtitle="We Fix all Brands, From A to Z!"
      />
      <ServiceContent {...data} />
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
