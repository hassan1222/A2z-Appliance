"use client";
import React from "react";
import Image from "next/image";
import { useState } from "react";
const HeroSec = ({ imageUrl, title, subtitle }) => {
  const [isLoading, setIsLoading] = useState(true); // Track image loading state

  const handleImageLoad = () => {
    setIsLoading(false); // Hide loading spinner when image is loaded
  };

  return (
    <div className="relative  z-10">
      <div>
        <Image
          height={500}
          width={500}
          src={imageUrl}
          alt="Image"
          className=" object-cover object-center w-full h-[90%]  sm:h-screen"
        />
      </div>
      <div className="absolute bottom-[10%] w-full z-10  text-white px-8 py-5 sm:py-8 bg-opacity-50 bg-green-900">
        <h2 className="md:text-3xl lg:3xl  sm:w-2/5 lg:w-2/4 font-extrabold">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default HeroSec;
