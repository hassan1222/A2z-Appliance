"use client";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I know if my fridge needs professional repair?",
      answer:
        "If your fridge isn’t cooling, making strange noises, or showing leaks, it’s time to call a professional. Ignoring the issue could lead to bigger (and more expensive) problems.",
    },
    {
      question: "Do you offer emergency or weekend refrigerator repair?",
      answer: "",
    },
  ];

  return (
    <div className=" p-6 bg-green-50 rounded-lg">
      <h2 className="text-4xl font-bold text-center mb-6 text-primary">(FAQ) Frequently Asked Questions</h2>
      <div className="m-6 divide-y divide-green-200 mt-10">
        {faqs.map((faq, index) => (
          <div key={index} className="py-4">
            <button
              className="w-full text-left flex justify-between items-center text-green-800 font-medium focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <span className="text-green-500 text-xl">
                {openIndex === index ? "-" : "+"}
              </span>
            </button>
            {openIndex === index && faq.answer && (
              <p className="mt-2 text-green-700 text-sm">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}