import React from "react";
import { FaRegCircleDot } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

export default function AboutUs() {
  return (
    <div id="about" className="bg-[#e6f7f2] ">
      <h2 className="text-primary text-center pt-5 sm:py-10 text-2xl md:text-4xl font-bold">
        About Us
      </h2>
      <div className="flex flex-col md:flex-row-reverse ">
        <div className="flex flex-col w-full  md:w-1/2 p-8 md:px-10">
          <h3 className="text-primary text-xl md:text-3xl font-bold leading-snug mb-2">
            Your Trusted Appliance Repair Experts Since 2009
          </h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            A2Z Appliance Service Inc. specializes in appliance repair and HVAC
            repairs for American, high-end, and European brands. We offer fast
            same-day service with warranties, ensuring your appliances work like
            new again.
          </p>
          <ul className="space-y-5 mb-8">
            <li className="flex items-center space-x-2">
              <span className="text-primary">
                <FaRegCircleDot className="text-xl mr-2" />
              </span>
              <span className="text-gray-600">
                Fast Appliance Service Same-Day Repair
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-primary">
                <FaRegCircleDot className="text-xl mr-2" />
              </span>
              <span className="text-gray-600">
                Our Services are available in Northern Virginia, Maryland, and
                <br />
                Washington DC
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-primary">
                <FaRegCircleDot className="text-xl mr-2" />
              </span>
              <span className="text-gray-600">
                Specializing in Sub-Zero, Thermador, Bosch, Miele, LG, Samsung,
                <br />
                and all-American and European Appliance Repairs
              </span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-primary">
                <FaRegCircleDot className="text-xl mr-2" />
              </span>
              <span className="text-gray-600">
                Exclusive Discounts for Seniors and Military Personnel
              </span>
            </li>
          </ul>
          <div className="flex space-x-8  my-10">
            <div>
              <h4 className="text-primary text-2xl font-bold">36k+</h4>
              <p className="text-gray-600">Satisfied Customers</p>
            </div>
            <div>
              <h4 className="text-primary text-2xl font-bold">35k+</h4>
              <p className="text-gray-600">Projects Done</p>
            </div>
          </div>
          <Link href="#contact" className=" bg-primary w-fit text-white px-8 py-2 mb-4 rounded-md font-medium ">
            Call Now
          </Link>
        </div>
        <div  className=" flex flex-col md:w-1/2">
        <div className="w-full  h-full  relative">
          <div className="max-h-[300]">
          <Image
            // src="/home/about.svg"
            src="https://medivo-app.s3.us-east-2.amazonaws.com/images/about.svg"
            height={500}
            width={500}
            alt="Technicians"
            priority={true} 
            quality={75}
            className="md:absolute md:left-1/3 md:bottom-1/4 z-10 w-3/5 2xl:w-[42%] object-cover   mx-auto"
          />
          </div>
            <div
              className="absolute bottom-0 left-0 right-0 z-0 bg-primary w-full h-1/2"
              style={{
                clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0% 100%)",
              }}
            ></div>
            <div
              className="absolute bottom-0 left-0 right-0 z-1 bg-[#082556] w-full h-1/2"
              style={{
                clipPath: "polygon(0 0, 0% 100%, 60% 100%)",
              }}
            ></div>
        </div>
        </div>
      </div>
    </div>
  );
}
