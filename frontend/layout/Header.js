import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 sm:pt-6 ">
      <div className=" mx-auto flex items-center justify-between p-4 px-4">
        <div className="flex flex-col items-center space-x-4">
          <div className="mr-auto sm:mr-0">
            <Link href="/">
            <Image
              src="/header/logo.svg"
              height={500}
              width={500}
              alt="A2Z Logo"
              className="w-[66px] h-[61px] max-h-[300px] sm:h-36 sm:w-40"
            />
            </Link>
          </div>
          <div className="block sm:hidden space-y-1 mt-1">
            <h1 className="text-primary text-xs font-bold">A2Z Appliance Service INC.</h1>
            <p className="text-[10px] ">
              We Fix all Brands, From A to Z!
            </p>
          </div>
        </div>
        <div className="hidden md:flex flex-col items-center justify-center text-center space-y-4">
          
          <div className="space-y-2">
            <h1 className="lg:text-3xl text-primary font-bold">A2Z Appliance Service INC.</h1>
            <p className="lg:text-2xl ">
              We Fix all Brands, From A to Z!
            </p>
          </div>
          {/* <nav className=" space-x-6">
            <Link href="/" className="lg:text-2xl hover:text-primary">
              Home
            </Link>
            <Link href="/#about" className="lg:text-2xl  hover:text-primary">
              About Us
            </Link>
            <div className="relative group inline-block">
              <Link href="/#services" className="lg:text-2xl hover:text-primary">
                Services
              </Link>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md py-2 w-56 z-50">
                <Link href="/refrigerator-repairing" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Refrigerator Repair
                </Link>
                <Link href="/washer-&-dryer-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Washer & Dryer Repair
                </Link>
                <Link href="/microwave-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Microwave Repair
                </Link>
                <Link href="/dishwasher-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Dishwashers Repair
                </Link>
                <Link href="/heating-&-air-conditioning-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Heating & Air Conditioning
                </Link>
                <Link href="/american-&-european-appliances" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  All High End Appliances
                </Link>
                <Link href="/garbage-disposal-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Garbage Disposal
                </Link>
                <Link href="/cooking-range-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-primary hover:bg-gray-100">
                  Gas/Electric Ranges
                </Link>
              </div>
            </div>
            <Link href="/blogs" className="lg:text-2xl hover:text-primary">
              Blogs
            </Link>
          </nav> */}
        </div>

        <div className="text-right">
  <p className="text-xs sm:text-lg">Contact Us</p>
  <Link
    href="tel:703-680-3008"
    className=" text-xs font-semibold sm:text-lg block"
  >
   <FaPhone className="inline mr-1"/> 703-680-3008
  </Link>
  <Link
    href="mailto:a2zappliance1@gmail.com"
    className="text-xs  sm:text-lg "
  >
    <IoMail className="inline mr-1"/> a2zappliance1@gmail.com
  </Link>
  <Link
    href="tel:703-680-3008"
    className="bg-primary w-fit  text-xs font-bold sm:text-lg block ml-auto text-white px-6 py-2 rounded mt-2"
  >
    Call Now
  </Link>
</div>

      </div>
      <div className=" justify-center  bg-primary py-4 hidden md:flex">
      <nav className=" space-x-6 ">
            <Link href="/" className="lg:text-2xl hover:text-white ">
              Home
            </Link>
            <Link href="/#about" className="lg:text-2xl  hover:text-white">
              About Us
            </Link>
            <div className="relative group inline-block">
              <Link href="/#services" className="lg:text-2xl hover:text-white">
                Services
              </Link>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md py-2 w-56 z-50">
                <Link href="/refrigerator-repairing" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Refrigerator Repair
                </Link>
                <Link href="/washer-&-dryer-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Washer & Dryer Repair
                </Link>
                <Link href="/microwave-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Microwave Repair
                </Link>
                <Link href="/dishwasher-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Dishwashers Repair
                </Link>
                <Link href="/heating-&-air-conditioning-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Heating & Air Conditioning
                </Link>
                <Link href="/american-&-european-appliances" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  All High End Appliances
                </Link>
                <Link href="/garbage-disposal-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Garbage Disposal
                </Link>
                <Link href="/cooking-range-repair" className="block text-left px-4 py-2 text-gray-800 hover:text-green-800 hover:bg-gray-100">
                  Gas/Electric Ranges
                </Link>
              </div>
            </div>
            <Link href="/blogs" className="lg:text-2xl hover:text-white">
              Blogs
            </Link>
          </nav>
      </div>
    </header>
  );
}
