import React from "react";
import Image from "next/image";
import { GiWorld } from "react-icons/gi";
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

export default function Feedback() {
  return (
    <div className=" bg-[#e6f7f2]">
      <div className=" p-12 rounded-lg w-[90%] m-auto   md:flex md:items-center md:justify-between">
        <div className="space-y-6 text-center md:text-left md:w-1/2 mb-8 md:mb-0">
          <h2 className="text-xl md:text-3xl mb-8 font-semibold text-gray-800">
            We Value Your Honest <br /> Feedback
          </h2>
          <div className="space-y-3">
            <div className="flex items-center  md:justify-start space-x-4">
              <div className="bg-primary p-2 rounded-full">
                <FaPhone className="text-white" />
              </div>
              <a
                href="tel:703-680-3008"
                rel="noopener noreferrer"
                className="text-left font-medium text-md text-gray-600 "
              >
                Call Now <br /> 703-680-3008
              </a>
            </div>
            <div className="flex items-center  md:justify-start space-x-4">
              <div className="bg-primary p-2 rounded-full">
                <IoMail className="text-white" />
              </div>
              <a
                href="email: a2zappliance1@gmail.com"
                rel="noopener noreferrer"
                className="text-left font-medium text-md mr-0 text-gray-600 "
              >
                Email Address
                <br /> a2zappliance1@gmail.com
              </a>
            </div>
            <div className="flex items-center  md:justify-start space-x-4 mb-3 md:mb-0">
              <div className="bg-primary p-2 rounded-full">
                <GiWorld className="text-white" />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=16156+Radburn+St,+Woodbridge,+Virginia,+22191"
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-gray-700 text-md"
              >
                16156 Radburn St,
                <br /> Woodbridge, Virginia, 22191
              </a>
            </div>
          </div>
        </div>

        <div className=" md:block w-[100%] md:w-[2px]  mb-10  md:mb-0   h-[2px] md:h-96 bg-gradient-to-r md:bg-gradient-to-b from-[#e7f8f3] via-[#1f7359] to-[#e7f8f3]"
        // style={{
        //   background:
        //     "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(31,115,89,1) 19%, rgba(31,115,89,1) 80%, rgba(255,255,255,1) 100%)",
        // }}
        ></div>


        <div className="mt-8 md:mt-0 md:w-1/2 text-center space-y-4">
          <Image
            src="/home/qr.png"
            alt="QR Code"
            height={500}
            width={500}
            className="w-56 h-56 object-cover  mx-auto rounded-lg shadow-2xl shadow-primary border-[16px] border-[#1f7359]"
          />
          <h3 className="text-xl font-semibold text-gray-800">SCAN ME</h3>
          <div>
          <p className="text-sm text-gray-600 mt-0">
            Leave a review to get{" "}
            <span className="font-bold text-primary">10%</span>
            <br /> off on your next fix.
          </p>
          <p className="text-gray-600 m-0">or</p>
          <p>
            <span className="block text-gray-600 ">Click on the link:</span>
          </p>
          <a
            href="https://a2zapplianceservice.com"
            className="text-blue-600 hover:underline text-sm"
          >
            https://a2zapplianceservice.com
          </a>
          </div>
        </div>
      </div>
    </div>
  );
}
