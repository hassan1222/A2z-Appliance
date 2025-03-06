import React from "react";
import Image from "next/image";
import Link from "next/link";

const BlogCard = ({ image, badge, title, description, alt, link }) => {
  return (
    <Link href={link}>
      {/* <div className="w-full rounded-lg overflow-hidden transform hover:scale-105 transition duration-300">
      <div className="flex justify-center w-full mx-auto max-w-[400px]">
        <div className="relative ">
        <img  src={image} alt={alt} className="object-cover object-center" /> */}
      <div className="w-full  overflow-hidden transform hover:scale-105 transition duration-300">
        <div className="flex justify-center w-full mx-auto max-w-[400px]">
          <div className="relative w-full h-[300px]">
            <img
              src={image}
              alt={alt}
              className="object-cover object-center rounded-lg w-full h-full"
            />
            <div className="absolute right-[3%] top-[3%] flex gap-2">
              {badge.slice(0, 2).map((badge, index) => (
                <span
                  key={index}
                  className="border-2 border-[#082556] text-xs sm:text-sm text-white bg-primary px-2 sm:px-4 py-1 rounded-md uppercase font-semibold"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="sm:p-6 py-6  sm:py-0 text-center">
          <div className="text-lg font-bold mt-4">{title}</div>
          <p className="text-gray-600 mt-2 line-clamp-2 ">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
