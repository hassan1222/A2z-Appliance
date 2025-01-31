import React from 'react';
import HeroSec from '@/components/common/HeroSec';
import ServiceContent from '@/components/common/ServiceContent';
import faqData from '../../faqs/faqData'
import FAQ from '@/components/common/FAQ';
import ReviewSection from '@/components/common/ReviewSection';
import Reviews from '@/components/home/Reviews';

export default function page() {
  const data = {
    title: "Expert Repair for High-End American & European Appliances",
    description: (
      <>
        <p className="text-gray-700 text-lg leading-relaxed">
          High-end appliances are more than just tools—they’re an investment in quality,
          style, and performance. When these appliances need repair, you don’t trust
          them to just anyone. At <strong>A2Z Appliance Service</strong>, we specialize in servicing <strong>luxury
          American and European brands</strong>, offering the expertise and care they deserve.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          Whether it’s a <strong>Sub-Zero refrigerator</strong> or a <strong>Miele dishwasher</strong>, our technicians have the
          specialized training to ensure your appliances are repaired to perfection. With local
          coverage across <strong>Northern Virginia, Maryland, and Washington DC</strong>, we’re here to keep your
          home running smoothly.
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            What Brands We Cover
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Our team is equipped to handle repairs for the most prestigious appliance brands, including:
          </p>
          <ul className="space-y-4 list-disc ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Sub-Zero</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Thermador</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Bosch</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Miele</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Viking</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Wolf</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Samsung</strong>
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>LG</strong>
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            We’re proud to have technicians with <strong>brand-specific certifications</strong> and advanced training, ensuring your appliance is in the best possible hands.
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Our Repair & Maintenance Approach
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            High-end appliances require <strong>precise care and attention</strong>, and we take that responsibility seriously:
          </p>
          <ul className="space-y-4 list-decimal ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Comprehensive Diagnostics:</strong> We start with a thorough assessment to identify the root cause of the issue.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>OEM Parts Only:</strong> We use <strong>Original Equipment Manufacturer (OEM)</strong> parts to maintain the integrity of your appliance.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Specialized Expertise:</strong> From luxury refrigerators to state-of-the-art ovens, we’re trained to handle even the most complex systems.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Top-Tier Workmanship:</strong> Our goal is not just to fix the issue but to restore your appliance to like-new performance.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Looking for proactive care? We also offer <strong>preventive maintenance</strong> plans tailored to high-end appliances.
          </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
            Why Choose A2Z?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Here’s why homeowners trust <strong>A2Z Appliance Service</strong> for their luxury appliances:
          </p>
          <ul className="space-y-4 list-disc ml-10">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Specialized Training:</strong> Our technicians are skilled in repairing premium American and European brands.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Proven Experience:</strong> We’ve worked with high-end appliances for years, so no problem is too complex for us.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Warranty Protection:</strong> We back our repairs with warranties on both parts and labor.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Local Service You Can Trust:</strong> With coverage across VA, MD, and DC, we’re always nearby when you need us.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Ready to Fix Your Luxury Appliance? Book Now
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Your high-end appliances deserve the best care. Call <strong>A2Z Appliance Service</strong> today for expert repairs or click below to schedule your service appointment online.
          </p>
        </div>
      </>
    ),
  };

  const reviews = [
    {
      id: 1,
      description: "Fast, Courteous. and Reliable. Repairman called right away after selecting appointment. Responsive to email. Availability on a weekend which I was glad to have had since I didn't want to miss a day a work. Repairman diagnosed, made some recommendations and replaced my ice maker within 30 minutes. Highly recommend. Fast and reliable.",
    name: "Paul P.",
    location: "Washington, DC",
      rating: 5.0,
      date: "6/1/2015",
    },{
    id: 2,
    description: "Quarish brought a plumber with him to repair our ice-maker. They were prompt, swift, knowledgeable, friendly and extremely professional. I will not only hire them again, I will recommend them to my real estate clients!",
    name :"Janet V.",
    location: "Vienna, VA",
      rating: 5.0,
      date: "12/19/2013",
    },
    {
      id: 3,
      description: "They responded quickly and replaced my icemaker. Unfortunately they had to return to replace an additional part to complete the job. The repair was fairly expensive, but it was completed satisfactory.",
      name: "Mitch M.",
    location: "Burke, VA",
      rating: 5.0,
      date: "9/5/2013",
    },
    {
      id: 4,
      description: "Prompt same day service to my broken ice maker. The two man team addressed the issues, thoroughly explained the issue and repaired.",
    name: "Doug M.",
    location: "Vienna, VA",
      rating: 5.0,
      date: "5/24/2010",
    },
    {
      id: 5,
      description: "Very professional excellent choice for landlords with repair needs on appliances old and new.",
    name: "Queen A.",
    location: "Washington, DC",
      rating: 5.0,
      date: "9/29/2016",
    },
  ];
  const reviewIndices = [12, 19];
  return (
    <div>

      <HeroSec imageUrl="/home/Appliances.webp" title="All high-end American & European Appliances" subtitle="High-end appliance repair" />
      <ServiceContent {...data} />
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.highEndAppliances} />
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: "High-End Appliance Repair | A2Z Appliance Service",
    description:
      "A2Z specializes in high-end American & European appliance repairs. Trust us for Sub-Zero, Thermador, Bosch, Miele, LG, Samsung & more.",
    keywords: "High-end appliance repair, European appliance repair, Sub-Zero repair service, Thermador appliance repair, Bosch appliance repair",
  };
}
