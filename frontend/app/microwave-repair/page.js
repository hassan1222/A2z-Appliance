import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import ServiceContent from '@/components/common/ServiceContent'
import ReviewSection from '@/components/common/ReviewSection';
import FAQ from '@/components/common/FAQ';
import faqData from '../../faqs/faqData';
import Reviews from "@/components/home/Reviews";


export default function page() {

  const data = {
    title: "Professional Microwave Repair in VA, MD & DC",
    description: (<>
    <p className="text-gray-700 text-lg leading-relaxed">
    Your microwave isn’t just an appliance—it’s your quick-cooking lifesaver. From late-night leftovers to busy weekday dinners, a functional microwave keeps your routine on track. So when it breaks down, we know it’s more than a small inconvenience. At A2Z Appliance Service, we’re here to bring the heat back to your kitchen with fast, reliable repairs across Northern Virginia, Maryland, and Washington DC.
        </p>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary">
          Common Microwave Issues We Fix
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          If your microwave’s acting up, you’re not alone! We tackle issues like:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Microwave Not Heating: </strong> No heat, no eats—let’s fix that.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Sparking or Arcing: </strong> Sparks? We’ll make them disappear.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
              <strong>Unusual Noises or Burning Smells:</strong> We’ll silence the noise and stop the smell.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Faulty Display or Touchpad: </strong> Buttons not responding? We’ve got the solution.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Turntable Not Rotating:</strong> No spinning? No problem.
            </li>
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Our Repair & Maintenance Approach
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          We don’t just tinker; we diagnose and solve. Here’s how we work:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            Thorough inspection of components like fuses, door switches, and the magnetron.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            Expertise in repairing all major brands, from GE and Samsung to LG, Panasonic, and even high-end European models.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            Same-day or next-day appointments to get your kitchen running ASAP.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            Your microwave deserves precision care, and we’re here to deliver just that.         
            </p>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-medium text-primary ">
          Why Choose A2Z?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
          We’re not just repair experts we’re your neighbors, committed to keeping your home humming. Here’s why customers trust us:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Certified Technicians:</strong>   Skilled in handling the most complex microwave systems safely.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Top-Quality Parts: </strong>  We use genuine OEM replacements for long-lasting repairs.
            </li>
            <li className="text-gray-700 text-base leading-relaxed">
            <strong>Peace of Mind: </strong>  Every repair comes with warranties and a satisfaction guarantee.
            </li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-3">
            We believe in hard work, honesty, and bringing good ol’ American service to every home we visit.
            </p>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
            Service Areas
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          From the bustling streets of Washington DC to the charming towns of Maryland and Northern Virginia, A2Z is proud to serve:
          </p>
          <ul className="space-y-4 list-disc ml-10 ">
            <li className="text-gray-700 text-base leading-relaxed">Alexandria</li>
            <li className="text-gray-700 text-base leading-relaxed">Arlington</li>
            <li className="text-gray-700 text-base leading-relaxed">Bethesda</li>
            <li className="text-gray-700 text-base leading-relaxed">Fairfax</li>
            <li className="text-gray-700 text-base leading-relaxed">Rockville</li>
            <li className="text-gray-700 text-base leading-relaxed">And more!</li>
          </ul>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Wherever you are in VA, MD, or DC, we’re ready to roll up our sleeves and help.
          </p>
        </div>
        <div className="mt-8">
          <h2 className="text-xl font-medium text-primary my-4">
          Need a Quick Microwave Fix? Call A2Z Today!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed my-2">
          Don’t wait another day to get your kitchen back on track. Whether it’s a small fix or a big repair, we’ve got the skills and the heart to deliver.
          </p> 
        </div>
    </>)
  };
  
  const reviews = [
    {
      id: 1,
      description: "Extremely prompt and showed up when they said. Kept me informed of what was going on. I am an absentee landlord. Told me that they would email me a receipt. I've not received it yet, work was done yesterday late afternoon. It was determined that the refrig. was not repairable and I was told I needed to buy a new one. A photo of the situation was sent to me. I had a little difficulty with understanding the phone conversations due to accents. Thought the service charge was very reasonable.",
    name: "Carol B.",
    location: "Herndon, VA",
      rating: 5.0,
      date: "8/8/2015",
    },{
    id: 2,
    description: "Did a good job. Came back to double check the repair and did not charge extra.",
    name: "John D.",
    location: "Washington, DC",
      rating: 5.0,
      date: "7/19/2015",
    },
    {
      id: 3,
      description: "No problem with the technician or the service for my convection microwave. The cost to repair was high but the repair was necessary. I did appreciate that the tech came the next day and had the necessary part on his truck -- did not have to wait for a parts order as had been the case with other companies in the past.",
    name: "Cheryl S.",
    location: "Washington, DC",
      rating: 5.0,
      date: "2/26/2015",
    },
    {
      id: 4,
      description: "Completed the work and was on time for the appointment. Good communication",
      name: "Monica L.",
      location: "Greenbelt, MD",
      rating: 5.0,
     date: "1/26/2010",
    },
    {
      id: 5,
      description: "Another contractor told us the entire microwave needed to be replaced. A2Z looked at the unit and said it could be fixed for a reasonable fee. The unit was fixed 2 days later. We would definitely hire them again and are very happy with the repair and the cost. Much cheaper than total replacement!",
    name: "April M.",
    location: "Stafford, VA",
      rating: 5.0,
      date: "10/17/2009",
    },
  ];

  const reviewIndices = [7,8];
  return (
    <div>
      <HeroSec imageUrl="/home/Microwave.webp" title="Ready to Cook Again? Schedule Your Range/Oven Repair!" subtitle="Microwave repair"/>
      <ServiceContent {...data}/>
      {/* <ReviewSection reviewIndices={reviewIndices} /> */}
      <Reviews reviews={reviews}/>
      <FAQ faqData={faqData.microwaveRepair} />
    </div>
  )
}


export async function generateMetadata() {
  return {
    title: "Expert Microwave Repair in VA, MD & DC | A2Z Appliance",
  description: "Is your microwave not heating or sparking? Trust A2Z for same-day repairs on all major brands in Northern VA, Maryland, and DC.Schedule your service today!",
    keywords:"Microwave repair, Microwave repair near me,Over-the-range microwave repair,Built-in microwave repair, Microwave not heating, Microwave sparking inside, LG microwave repair, Samsung microwave repair, Whirlpool microwave repair, Commercial microwave repair"
    };
}
