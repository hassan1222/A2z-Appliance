"use client";
import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import { GrFormNextLink, GrFormPreviousLink } from "react-icons/gr";

const testimonials = [
  {
    id: 1,
    text: "This entire interaction was pleasant and effective. The booking agent was professional and helpful. The service technician was on time, called before arriving, and efficient. Costs seemed reasonable.",
    name: "Lynn C",
    location: "Washington, DC",
    company: "A2Z Appliance Service",
  },
  {
    id: 2,
    text: "Fantastic service! The technician was thorough and resolved the issue promptly. I will definitely recommend A2Z Appliance Service to friends and family.",
    name: "John D",
    location: "Austin, TX",
    company: "A2Z Appliance Service",
  },
  {
    id: 3,
    text: "I appreciated the detailed explanation provided during the service. The team was professional and attentive to our needs. Great experience overall.",
    name: "Emily R",
    location: "Seattle, WA",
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
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    autoplaySpeed: 5000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <section className="text-center py-10 h-[60vh] sm:h-screen bg-gradient-to-b from-white via-[#e8f8f3] to-white">
      <h2 className="text-xl md:text-3xl font-bold text-center text-primary">Testimonials</h2>
      <p className="text-gray-600 text-center mt-2 sm:mb-8"  >
        Find Out why our clients trust us with their needs!
      </p>
      <div className="w-[97%] h-[full]  mx-auto ">
      <Slider {...settings} >
      {testimonials.map((testimonial) => (
      <div key={testimonial.id} className="mx-auto sm:h-56  h-32 mt-32 sm:mt-44 flex items-center justify-center">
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
                  <p className="text-[10px] md:text-sm text-gray-500 mb-1 sm:mb-4">{testimonial.location}</p>
                  <p className="text-[15px] text-primary md:text-lg">A2Z Appliance Service</p>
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
