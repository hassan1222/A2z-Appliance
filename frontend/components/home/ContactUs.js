"use client";
import React from "react";
import { FiPhone } from "react-icons/fi";
import { MdOutlineMessage } from "react-icons/md";
import Image from "next/image";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { submitEmail } from "@/api/form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";

const ContactForm = () => {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlePhoneChange = (value) => {
    setFormData((prevData) => ({
      ...prevData,
      phone: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    const result = await submitEmail(formData);
    if (result.success) {
      toast.success("Email sent successfully!", { position: "top-right" });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        message: "",
      });
    } else {
      toast.error("Error in sending email", { position: "top-right" });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        message: "",
      });
    }
    setLoading(false)
  };
  return (
    <div
      id="contact"
      className="py-10 md:py-16 px-10 lg:min-h-screen lg:flex lg:items-center lg:justify-center"
    >
      <div
        className=" bg-white border-4 border-[#23643d] shadow-xl shadow-gray-500 rounded-md px-2 sm:px-14 pt-8 max-w-6xl mx-auto flex flex-col  lg:flex-row gap-8 "
        style={{
          background:
            "radial-gradient(circle, rgba(245,253,250,1) 15%, rgba(255,255,255,1) 50%, rgba(245,253,250,1) 84%)",
        }}
      >
        <div className="flex-1 relative flex-col items-center lg:items-start text-center lg:text-left ">
          <h2 className="text-xl md:text-3xl font-bold mb-4">Contact Us</h2>

          
          <p className="mb-2 text-gray-600">
            Need Any Urgent Help? Call us Anytime!
          </p>
          <div className="flex flex-col md:flex-row justify-center lg:justify-start gap-4">
            <Link href="tel:705-608-9008" className="flex items-center justify-center bg-[#23643d] text-white px-4 py-2 rounded-md shadow-md ">
              <FiPhone className="mr-2" /> Call Now: 705-608-9008
            </Link>
            <Link href="tel:877-437-7795" className="flex items-center justify-center bg-[#23643d] text-white px-4 py-2 rounded-md shadow-md ">
              <MdOutlineMessage className="mr-2" /> Text: 877-437-7795
            </Link>
          </div>
          <p className="mt-4 text-gray-600">
          “There is a $99 service charge which is waived in the event of an issue, and only the cost of the fix or repair will be applied.”
          </p>
          <div className="flex justify-center">
            <Image
              src="/home/contact.png"
              alt="Contact"
              width={350}
              height={350}
              className="lg:absolute lg:bottom-0 lg:left-[30%] lg:-translate-x-1/4 object-cover"
            />
          </div>
        </div>
        <div className="flex-1 pb-8 w-10/12 mx-auto lg:w-full ">
          <form className="space-y-3" onSubmit={handleSubmit}>
            <div className="flex flex-col lg:flex-row lg:gap-4 lg:justify-between">
              <div className="">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full  border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col lg:flex-row lg:gap-4  lg:justify-between">
              <div className="flex-1">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="example@anything.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="phone">Phone</label>
                {/* <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                /> */}
                <PhoneInput
            country={'us'}
            value={formData.phone}
            onChange={handlePhoneChange}
            placeholder={"Number"}
            containerClass="!w-full"
            inputStyle={{
              width: '100%',
              border: '1px solid #d1d5db', 
              paddingLeft: '48px', 
              fontSize: '1rem',
            }}
            inputProps={{
              name: 'phone',
              required: true,
              autoFocus: false,
              className:
        'w-full border-2 shadow-lg border-gray-200 rounded-md px-4 mr-20 py-2 focus:outline-none',
            }}
          />
              </div>
            </div>
            <div>
              <label htmlFor="subject">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none "
              />
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea
                placeholder="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border-2 shadow-lg border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                rows={7}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#23643d] text-white px-4 py-2 rounded-md"
            >
              {loading ? "Sending..." :"Send Message"}
            </button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ContactForm;
