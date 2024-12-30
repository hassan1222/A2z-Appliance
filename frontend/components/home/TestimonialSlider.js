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
    className="absolute left-0 top-1/2 transform -translate-y-1/2 border-2 border-[#1f7359] text-primary rounded-full p-2 shadow-lg z-10"
  >
    <GrFormPreviousLink size={20} />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-0 top-1/2 transform -translate-y-1/2 border-2 border-[#1f7359]  text-primary rounded-full p-2 shadow-lg z-10"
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
    <section
      id="testimonials"
      className="py-8 md:py-14"
      style={{
        background:
          "linear-gradient(90deg, rgba(255,255,255,1) 9%, rgba(245,253,250,1) 29%, rgba(248,254,251,1) 73%, rgba(255,255,255,1) 94%)",
      }}
    >
      <div className=" mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary">
          Testimonials
        </h2>
        <p className="text-gray-600 text-center mt-2">
          See what our clients have to say!
        </p>
        <div className=" w-3/5 mx-auto">
          <Slider {...settings}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className=" md:p-8 lg:p-14 relative ">
                <div className="test border-4 border-[#1f7359]  shadow-lg rounded-lg p-8 ">
                  <div className="flex justify-between items-center ">
                    <div className="w-4/5">
                      <p className="text-gray-700 italic mb-4">
                        "{testimonial.text}"
                      </p>
                      <div>
                        <h4 className="text-lg font-bold">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-500 mb-4">
                          {testimonial.location}
                        </p>
                        <p className="text-primary text-lg">
                          A2Z Appliance Service
                        </p>
                      </div>
                    </div>
                    <div>
                      <span className="text-9xl font-extrabold text-primary">
                        {testimonial.id}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
