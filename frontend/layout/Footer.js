import React from 'react'
import Image from "next/image";
import { FaPhone } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdLocationPin } from "react-icons/md";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-10">
    <div className=" mx-auto px-10 grid grid-cols-1 md:grid-cols-4 ">
      <div className="space-y-4   ">
        <div className="flex items-center space-x-2">
          <Image src="/header/logo.svg" alt="Logo" height={500} width={500} className="w-20 h-20" />
        </div>
        <p className="text-sm leading-relaxed">
          A2Z Appliance Service Inc. has been a dependable option for appliance repair since 1995. We repair all major brands, so you can be sure your favorites receive the maintenance they require to function properly.
        </p>
        <div className="space-y-3 md:hidden">
        <Link href="https://www.google.com/maps/search/?api=1&query=16156+Radburn+St,+Woodbridge,+Virginia,+22191" rel='noopener noreferrer' className="rounded-full cursor-pointer">  
            <span className="text-sm"><MdLocationPin className='inline h-5 w-5 '/> 16156 Radburn St., Woodbridge, Virginia, 22191</span>
          </Link>
        <Link href="tel:703-680-3008" rel='noopener noreferrer' className="flex items-center space-x-2 cursor-pointer">
          <span className="text-sm"><FaPhone className='inline '/> 703-680-3008</span>
        </Link>
        <Link href="mailto: a2zappliance1@gmail.com" rel='noopener noreferrer' className="flex items-center space-x-2 cursor-pointer">
          <span className="text-sm"> <IoMail className='inline '/> a2zappliance1@gmail.com</span>
        </Link>
      </div>
        <div className="flex space-x-4">
          <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className="bg-white p-2 rounded-full cursor-pointer">
            <FaFacebookF className='text-primary'/>
          </a>
          <a href="https://www.instagram.com" rel='noopener noreferrer' target='_blank' className="bg-white p-2 rounded-full cursor-pointer">
            <AiFillInstagram className='text-primary'/>
          </a>
          <a href="https://www.linkedin.com" target='_blank' rel='noopener noreferrer' className="bg-white p-2 rounded-full cursor-pointer">
          <FaLinkedinIn className='text-primary font-semibold'/>
          </a>
        </div>
      </div>
  
      <div className="space-y-4 ml-[25%]  mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Services</h4>
        <ul className="text-sm space-y-2">
          <li><Link href="/refrigerator-repairing" className="hover:underline">Refrigerator </Link></li>
          <li><Link href="/washer-&-dryer-repair" className="hover:underline">Washer & Dryer </Link></li>
          <li><Link href="/dishwasher-repair" className="hover:underline">Microwave </Link></li>
          <li><Link href="/garbage-disposal-repair" className="hover:underline">Dishwashers </Link></li>
          <li><Link href="/heating-&-air-conditioning-repair" className="hover:underline">Heating & Air Conditioning</Link></li>
          <li><Link href="/heating-&-air-conditioning-repair" className="hover:underline">All High End Appliances</Link></li>
          <li><Link href="/heating-&-air-conditioning-repair" className="hover:underline">Garbage Disposal</Link></li>
          <li><Link href="/heating-&-air-conditioning-repair" className="hover:underline">Gas/Electric Ranges</Link></li>
        </ul>
      </div>
  
      <div className="space-y-4 ml-[30%]  mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Pages</h4>
        <ul className="text-sm space-y-2">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/#services" className="hover:underline">Services</Link></li>
          <li><Link href="/#about" className="hover:underline">About</Link></li>
          <li><Link href="/blogs" className="hover:underline">Blogs</Link></li>
          <li><Link href="/#testimonials" className="hover:underline">Testimonials</Link></li>
        </ul>
      </div>
  
      <div className="space-y-4 mt-10 hidden md:block">
        <h4 className="text-lg font-semibold">Contact Info</h4>
        <p className="text-sm">16156 Radburn St, Woodbridge, Virginia, 22191</p>
        <Link href="tel:703-680-3008" className="flex items-center space-x-2">
          <span className="text-sm"><FaPhone className='inline '/> 703-680-3008</span>
        </Link>
        <button href="mailto:a2zappliance1@gmail.com" className="flex items-center space-x-2">
          <span className="text-sm"> <IoMail className='inline '/> a2zappliance1@gmail.com</span>
        </button>
      </div>
    </div>
  
    <div className="border-t border-white mt-8 py-4 text-center text-sm">
      © 2024 A2Z Appliance Service Inc. All Rights Reserved.
    </div>
  </footer>
  
  )
}
