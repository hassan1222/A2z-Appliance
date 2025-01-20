"use client";
import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";
import { FaArrowRight } from "react-icons/fa";
import reviews from '../../reviews/reviews'

import Link from "next/link";

const testimonials = [
  {
    id: 1,
    text: "They called right away to schedule a time to look at and repair our dryer; they arrived on time and made the necessary repairs, exlaining what was necessary before proceedng. I would recommend them to any other homeowner in need of appliance service.",
    name: "John C.",
    location: "Springfield, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 2,
    text: "The technician was very knowledgeable and discovered the problem I was having. He ordred the part and had us back in service very quickly. A+ service and communication.",
    name: "Maurice K.",
    location: "Hyattsville, MD",
    company: "A2Z Appliance Service",
  },
  {
    id: 3,
    text: "A2Z arrived same day diagnosed the problem with the oven: a faulty broler ignitor, had the part on the truck and made the repair all in one visit. Problem soved. Thanks!",
    name: "Chris C.",
    location: "Washington, DC",
    company: "A2Z Appliance Service",
  },
  {
    id: 4,
    text: "Very quick response. Two techs arrived at my house within 90 minutes and diagnosed the problem. Reasonably priced and seemed honest.",
    name: "Bill R.",
    location: "Alexandria, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 5,
    text: "Mr Quraish and his colleague did a great job. They called to confirm their appointment, were on-time, quickly identified the problem and quickly repaired the problem. They were very professional and very clean during their visit. I will use their services again and would recommend them to my friends.",
    name: "James T. ",
    location: "Alexandria, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 6,
    text: "Service Magic did terrific job setting us up with this vendor. A2Z arrived early, did a good job, at a very reasonable rate. The problem was fixed much more quickly than i expected.",
    name: "David G. ",
    location: "Fairfax, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 7,
    text: "They came to fix my dishwasher at a time that was convenient for me so that I did not have to miss work. They had the part in their supplies and fixed it immediately.",
    name: "Lisa D. ",
    location: "Arlington, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 8,
    text: "I received a call back within seconds from submitting my request. Although the other two companies called, 1 15 minutes later and the other 30 minutes later, I took A2Z just for their ingenuity for returning calls.",
    name: "Sandra F. ",
    location: "Stafford, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 9,
    text: "Sandeep was very professional and courteous. He offered additional guidance and home maintenance tips which were greatly appreciated. I have A2Z& business card and will definitely use their services in the future.",
    name: "Lajeune C.",
    location: "Stafford, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 10,
    text: "They called immediately after we sent the request, called again to verify time of arrival, arrived precisely on time and completed the job successfully.",
    name: "Karen C. ",
    location: "Woodbridge, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 11,
    text: "Called me within minutes of me pressing Submit button on Service Magic site. Came next day and fixed my dishwasher in under one hours. First class company and friendly too.",
    name: "Stephen M. ",
    location: "Silver Spring, MD",
    company: "A2Z Appliance Service",
  },
  {
    id: 12,
    text: "Very quick response. Repairman not only made repair in timely fashion, but took the time to show me, in detail, what the problem was with my all-in-one, washer/dryer combo. I&apos;d recommend them to others and wouldn&apos;t hesitate to use them again.",
    name: "Terri G. ",
    location: "Fairfax, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 13,
    text: "Technicians were extremely courteous and knowledgeable. They diagnosed my refrigerator problem right away, ordered the part, and had my refrigerator fixed in 48 hours. Would definitely do business with A2Z Appliances again!",
    name: "Nick O. ",
    location: "Woodbridge, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 14,
    text: "Excellent same day service. Received a call within minutes of placing the request in Home Advisor. Office manager provided excellent customer service. Overall a very pleasant experience.",
    name: "Juan R. ",
    location: "Centreville, VA",
    company: "A2Z Appliance Service",
  },
  {
    id: 15,
    text: "They arrived at my door within 2 hours of the call. Replaced my ailing refrigerator compressor and showed me how to avoid future problems. Very good.",
    name: "Elaine R. ",
    location: "Silver Spring, MD",
    company: "A2Z Appliance Service",
  },
];

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-0 top-1/2 transform -translate-y-1/2 border-2 border-[#1f7359] text-primary rounded-full p-1 sm:p-2 shadow-lg z-10"
  >
    <GrFormPreviousLink size={20} />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 transform -translate-y-1/2 border-2 border-[#1f7359]  text-primary rounded-full p-1 sm:p-2 shadow-lg z-10"
  >
    <GrFormNextLink size={20} />
  </button>
);

const TestimonialSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <section className="text-center py-10 h-[60vh] sm:h-[85vh] bg-gradient-to-b from-white via-[#e8f8f3] to-white">
      <h2 className="text-xl md:text-3xl font-bold text-center text-primary">Testimonials</h2>
      <p className="text-gray-600 text-center mt-2 sm:mb-8"  >
        Find Out why our clients trust us with their needs!
      </p>
      <div className="w-[97%] h-[full]  mx-auto ">
      <Slider {...settings} >
      {reviews.map((testimonial) => (
      <div key={testimonial.index} className="mx-auto sm:h-56  h-44 mt-28 sm:mt-44 flex items-center justify-center">
        <div className="relative flex items-center justify-center w-full mt-8">
          <div className="absolute bg-white p-6 rounded-xl shadow-md border-4 border-[#1f7359] transform rotate-[12deg] sm:rotate-6 sm:translate-x-7  scale-104 z-[1] aspect-[5/2] w-full max-w-[75vw]  sm:max-w-lg md:max-w-xl lg:max-w-3xl"></div>
          <div className="absolute bg-white p-6 rounded-xl shadow-md border-4 border-[#1f7359] transform rotate-[6deg] sm:rotate-3 sm:translate-x-2 scale-104 z-[1] aspect-[5/2] w-full max-w-[75vw] sm:max-w-lg md:max-w-xl lg:max-w-3xl"></div>
          <div className="absolute bg-white p-2 lg:p-6 rounded-xl shadow-lg transform scale-100 z-[3] border-4 border-[#1f7359] aspect-[5/2] w-full max-w-[75vw] sm:max-w-lg md:max-w-xl  lg:max-w-3xl">
            <div className="flex justify-between items-center ">
              <div className=" md:w-4/5 mr-auto text-left space-y-2">
                <p className="text-[2.5vw] sm:text-sm lg:text-base text-gray-700 italic sm:mb-4">
                {testimonial.text}
                </p>
                <div>
                  <h4 className="md:text-lg font-bold">{testimonial.name}</h4>
                  <p className="text-[10px] md:text-sm text-gray-500 mb-0.5 sm:mb-4">{testimonial.location}</p>
                  <p className="text-[15px] text-primary md:text-lg mb-1">A2Z Appliance Service</p>
                  <Link href="https://www.homeadvisor.com/rated.A2ZApplianceService.16125080.html" target="_blank">All Reviews <FaArrowRight className="inline ml-2"/></Link>
                </div>
              </div>
              <div className="hidden md:block">
                {/* <span className="sm:text-7xl lg:text-9xl font-extrabold text-primary">{testimonial.id}</span> */}
                <Image src="/header/logo.png" alt="Logo" height={500} width={500} className="w-20 h-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
      ))}
      </Slider>
      </div>
    </section>
  );
};

export default TestimonialSlider;
