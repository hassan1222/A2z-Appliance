import React from 'react'
import Image from "next/image";
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdLocationPin } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-10">
    <div className=" mx-auto px-10 grid grid-cols-1 md:grid-cols-4 ">
      <div className="space-y-4   ">
        <div className="flex items-center space-x-2">
          <Image src="/header/logo.png" alt="Logo" height={500} width={500} className="w-20 h-20" />
        </div>
        <p className="text-sm leading-relaxed">
          A2Z Appliance Service Inc. has been a dependable option for appliance repair since 1995. We repair all major brands, so you can be sure your favorites receive the maintenance they require to function properly.
        </p>
        <div className="space-y-3 md:hidden">
        <a href="#" className="rounded-full">  
            <span className="text-sm"><MdLocationPin className='inline h-5 w-5 '/> 16156 Radburn St., Woodbridge, Virginia, 22191</span>
          </a>
        <div className="flex items-center space-x-2">
          <span className="text-sm"><FaPhone className='inline '/> 703-680-3008</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm"> <IoMail className='inline '/> a2zappliance1@gmail.com</span>
        </div>
      </div>
        <div className="flex space-x-4">
          <a href="#" className="bg-white p-2 rounded-full">
            <FaFacebookF className='text-primary'/>
          </a>
          <a href="#" className="bg-white p-2 rounded-full">
            <CiInstagram className='text-primary'/>
          </a>
          <a href="#" className="bg-white p-2 rounded-full">
          <FaLinkedinIn className='text-primary'/>
          </a>
        </div>
      </div>
  
      <div className="space-y-4 ml-[25%]  mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Services</h4>
        <ul className="text-sm space-y-2">
          <li><a href="#" className="hover:underline">Refrigerator</a></li>
          <li><a href="#" className="hover:underline">Washer and Dryer</a></li>
          <li><a href="#" className="hover:underline">Dishwasher and Range</a></li>
          <li><a href="#" className="hover:underline">Garbage Disposal & Microwave</a></li>
          <li><a href="#" className="hover:underline">Heating and Air Condition System</a></li>
        </ul>
      </div>
  
      <div className="space-y-4 ml-[30%]  mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Pages</h4>
        <ul className="text-sm space-y-2">
          <li><a href="#" className="hover:underline">Home</a></li>
          <li><a href="#" className="hover:underline">Services</a></li>
          <li><a href="#" className="hover:underline">About</a></li>
          <li><a href="#" className="hover:underline">Blogs</a></li>
          <li><a href="#" className="hover:underline">Testimonials</a></li>
        </ul>
      </div>
  
      <div className="space-y-4 mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Contact Info</h4>
        <p className="text-sm">16156 Radburn St., Woodbridge, Virginia, 22191</p>
        <div className="flex items-center space-x-2">
          <span className="text-sm"><FaPhone className='inline '/> 703-680-3008</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm"> <IoMail className='inline '/> a2zappliance1@gmail.com</span>
        </div>
      </div>
    </div>
  
    <div className="border-t border-white mt-8 pt-4 text-center text-sm">
      © 2024 A2Z Appliance Service Inc. All Rights Reserved.
    </div>
  </footer>
  
  )
}
