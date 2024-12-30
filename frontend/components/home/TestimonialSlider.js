"use client";
import React from "react";
import Slider from "react-slick";
import Image from "next/image";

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
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-green-800">
          Testimonials
        </h2>
        <p className="text-gray-600 text-center mt-2">
          See what our clients have to say!
        </p>
        <div className="mt-12 w-3/4 mx-auto">
          <Slider {...settings}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="p-3 relative ">
                <div className=" bg-white shadow-lg rounded-lg p-8 before:content-[''] before:absolute  before:inset-1 before:rotate-6 before:bg-gray-300 before:rounded-lg before:-z-10">
                  <div className="flex ">
                  <div>
                    <p className="text-gray-700 italic mb-4">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <h4 className="text-lg font-bold text-green-800">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <div>
                    <span>{testimonial.id}</span>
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
