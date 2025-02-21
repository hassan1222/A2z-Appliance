'use client';
import React from 'react';
import HeroSec from './HeroSec';
// import parse from "html-react-parser";
import { useState, useEffect } from 'react';
import { getSingleBlogs } from '../../api/blog';

export default function BlogDetail({id}) {

  // const [blog, setBlog] = useState(null);
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   const fetchBlogData = async () => {
  //     try {
  //       const result = await getSingleBlogs(id);
  //       setBlog(result); 
  //     } catch (error) {
  //       console.error("Failed to fetch blog or related blogs:", error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  
  //   if (id) fetchBlogData();
  // }, [id]);


  // if (isLoading) {
  //   return (
  //     <div className="flex items-center justify-center min-h-screen">
  //       <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  //     </div>
  //   );
  // }

  // if (!blog) {
  //   return <div className="text-center py-8">Blog not found</div>;
  // }

  const data = {
    title: "Gas/Electric Ranges and Wall Ovens Repair Services",
    description:
      "At A2Z Appliance Service, we specialize in cooking ranges and wall ovens repair to keep your kitchen functioning seamlessly. Our experienced technicians are ready to address any issue, ensuring your ranges/ovens operates at its best.",
    sections: [
      {
        subtitle: "Understanding Your Washer",
        listItems: [
          "Diagnostic Services: We use state-of-the-art test equipment to identify problems such as uneven heating, burner ignition issues, or control panel malfunctions, providing precise solutions for your range.",
          "Comprehensive Repairs: From fixing faulty burners and igniters to addressing electrical or gas-related issues, we provide effective repairs for all types and brands of cooking ranges.",
          "Preventive Maintenance: Extend the life of your range with our maintenance services, including cleaning burners, inspecting connections, and performing tune-ups to ensure consistent performance.",
          "Professional Service: Our team is committed to providing professional, courteous, and efficient service, ensuring your complete satisfaction.",
        ],
      },
      {
        subtitle: "Advanced Maintenance Tips",
        listItems: [
          "Regularly inspect electrical or gas connections for safety.",
          "Use manufacturer-recommended cleaning solutions to maintain components.",
          "Schedule periodic professional check-ups for optimal performance.",
          "Avoid overloading appliances to prevent strain on components.",
        ],
      },
      {
        subtitle: "Common Issues and Solutions",
        listItems: [
          "Uneven heating: Check for faulty burners or heating elements.",
          "Ignition issues: Clean and inspect the igniter and connections.",
          "Control panel malfunctions: Reset the appliance or consult a technician.",
          "Gas leaks: Immediately shut off the gas supply and call a professional.",
        ],
      },
    ],
  };

  return (
    <div>
      <HeroSec
        imageUrl="/blog/machine.svg"
        title={data.title}
        subtitle="We Fix all Brands, From A to Z!"
      />
      <div className="py-10 px-6 max-w-[87%] mx-auto lg:py-16 space-y-7">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">The Ultimate Guide to Washers & Dryers</h2>
        <p className="text-gray-700 text-lg leading-relaxed">{data.description}</p>

        {data.sections.map((section, index) => (
          <div key={index} className='mb-2'>
            <h3 className="text-xl font-medium text-primary">{section.subtitle}</h3>
            <ul className="space-y-2 list-disc ml-7">
              {section.listItems.map((item, i) => (
                <li key={i} className="text-gray-700 text-base leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h3 className="text-lg font-bold">Conclusion</h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          By following these usage tips and being aware of common repair issues and solutions, you can ensure that your washers and dryers continue to serve you efficiently for years to come. However, if you encounter any major issues or are unsure about the repair process, it’s always best to consult with a professional appliance repair service like A2Z Appliance Service. With their expertise and experience, they can diagnose and fix any problem with your laundry appliances, keeping your laundry routine running smoothly.
        </p>
      </div>
    </div>
  );
}
