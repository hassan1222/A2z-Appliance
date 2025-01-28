
import React from "react";
import Link from "next/link";
import Image from "next/image";

const ServiceCard = ({ image, icon, title, description, url }) => {
  return (
    <div
      className="relative border-2 border-black overflow-hidden mx-auto max-w-[546px] w-full h-[400px] flex flex-col justify-center group"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
      {/* <div className="absolute inset-0 bg-gradient-to-b from-[#022d1f] via-[#022d1f] to-[#27d17c] opacity-40 "></div> */}
      <div className="relative  bg-opacity-80 w-full h-full flex flex-col items-center   text-center px-6 pt-4 group-hover:hidden">
        <div className="bg-primary p-3 rounded-full mb-5 mt-32 border-2 border-white">
          <Image src={icon} height={100} width={100} alt="Appliance repair" className="w-8 h-8" />
        </div>
        <h3 className="texl-xl md:text-3xl mb-2 font-bold text-white">{title}</h3>
        <p className="text-base md:text-lg text-white">{description}</p>
      </div>
      <div className="relative hidden group-hover:flex items-center justify-center text-center h-full">
        <Link href={url} className="bg-primary border-2 border-white text-white py-2 px-4 text-lg font-semibold">
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;

