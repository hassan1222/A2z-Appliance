"use client";
import { useState } from "react";

export default function FAQ({ faqData }) {  
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? 0 : index);
  };

  return (
    <div className="p-6 bg-[#E6F7F2] flex flex-col items-center rounded-lg">
      <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 md:mb-14 mt-10 text-primary">
        (FAQ) Frequently Asked Questions
      </h2>
      <div className="m-6 divide-y divide-gray-300  w-[90%] mt-10 mb-20">
        {faqData.map((faq, index) => (
          <div key={index} className="py-4">
            <button
              className="w-full text-left flex justify-between items-center text-primary font-medium focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-gray-800 text-xl mt-5">{faq.question}</span>
              <span className="text-primary text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>
            {openIndex === index && faq.answer && (
              <p className="mt-2 text-gray-700 text-lg">{faq.answer}</p>
            )}
          </div>
        ))}
        <div className="divide-gray-300"></div>
      </div>
    </div>
  );
}
