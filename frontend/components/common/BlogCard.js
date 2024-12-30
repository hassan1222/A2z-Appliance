import React from "react";
import Image from "next/image";

const BlogCard = ({ image, badge, title, description }) => {
  return (
    <div className="w-full rounded-lg overflow-hidden transform hover:scale-105 transition duration-300">
      <div className="flex justify-center w-full mx-auto max-w-[400px]">
        <div className="relative ">
        <Image height={500} width={500} src={image} alt={title} className="object-cover object-center" />
        <span className="absolute right-[3%] top-[3%] border-2 border-blue-500 text-xs  sm:text-sm  text-white bg-primary px-2 sm:px-3 py-1 rounded-sm uppercase font-semibold">
          {badge}
        </span>
        </div>
        
      </div>
      <div className="sm:p-6 py-6  sm:py-0 text-center"> 
        <h3 className="text-lg font-bold mt-4">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
      </div>
    </div>
  );
};

export default BlogCard;
