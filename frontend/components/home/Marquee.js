"use client";
import React from "react";
import Image from "next/image";
import Slider from "react-slick";

const Marquee = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 0, // Continuous scrolling
    cssEase: "linear", // Smooth linear animation
    pauseOnHover: false, // Disable pause on hover
  };

  return (
    <div className="py-5 my-16" style={{ background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(245,253,250,1) 51%)"}}>
      <div
        className="md:block w-[90%] mx-auto  shadow-primary h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(31,115,89,1) 19%, rgba(31,115,89,1) 80%, rgba(255,255,255,1) 100%)",
        }}
      ></div>
      <div className="my-8 w-full">
        <Slider {...settings}>
          <div>
            <img src="/home/marquee/Bosch.png" alt="Bosch" className="h-6" />
          </div>
          <div>
            <img src="/home/marquee/sharp.png" alt="Sharp" className="h-6" />
          </div>
          <div>
            <img
              src="/home/marquee/panasonic.png"
              alt="Panasonic"
              className="h-6"
            />
          </div>
          <div>
            <img src="/home/marquee/miele.png" alt="Miele" className="h-6" />
          </div>
          <div>
            <img
              src="/home/marquee/kitchenaid.png"
              alt="KitchenAid"
              className="h-6 object-cover"
            />
          </div>
        </Slider>
      </div>
      <div
        className="md:block w-[90%] mx-auto  shadow-primary h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(31,115,89,1) 19%, rgba(31,115,89,1) 80%, rgba(255,255,255,1) 100%)",
        }}
      ></div>
    </div>
  );
};

export default Marquee;
