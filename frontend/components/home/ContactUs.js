"use client";
import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { submitEmail } from "../../api/form";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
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
      phoneNumber: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await submitEmail(formData);
    if (result.success) {
      setSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        address: "",
        message: "",
      });
    } else {
      toast.error("Error in sending email", { position: "top-right" });
    }
    setLoading(false);
  };

  return (
    <div className="relative py-10 px-6 flex flex-col lg:flex-row justify-center items-center min-h-screen">
      <div className="absolute inset-0">
        <Image
          src="/home/contact-form.jpg"
          alt="Contact form background"
          fill
          className="object-cover brightness-[35%]"
          priority
        />
      </div>
      {/* Content */}
      <div className="relative flex-1 p-6 text-center lg:text-left text-white pr-0 lg:pr-20 pl-0 lg:pl-20 max-w-2xl">
        <h2 className="text-5xl font-bold mb-4">Get in Touch</h2>
        <p className="hidden sm:block text-gray-300 text-2xl mb-4">
          Have any questions or inquiries? Feel free to reach out by filling out the form, and we'll get back to you as soon as possible.
        </p>
        <p className="text-gray-300 text-2xl ">
          We are here to help you with any concerns you may have. Contact us today!
        </p>
      </div>
      {/* Form */}
      <div className="relative bg-white shadow-xl rounded-md p-8 max-w-xl w-full flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1 w-full">
          <h2 className="text-2xl font-bold text-center mb-4">Contact Us</h2>
          {success ? (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Thank You!</h3>
              <p className="text-gray-600">
                Your message has been sent successfully. We'll get back to you soon.
              </p>
            </div>
          ) : (
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div className="flex flex-col">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="phone">Phone</label>
                <PhoneInput
                  country={'us'}
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                  containerClass="w-full"
                  inputStyle={{ width: '100%', border: '1px solid #d1d5db', paddingLeft: '48px' }}
                  inputProps={{
                    name: 'phoneNumber',
                    required: true,
                    autoFocus: false,
                    className: 'w-full border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none',
                  }}
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="message">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="border-2 border-gray-200 rounded-md px-4 py-2 focus:outline-none"
                  rows={5}
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-[#23643d] text-white px-4 py-2 rounded-md">
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ContactForm;
