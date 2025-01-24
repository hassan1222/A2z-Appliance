"use client";
import { useState } from "react";
import { PiQuotesLight } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    name: "George Williams",
    location: "Washington, DC",
    description:
      "They called immediately after we sent the request, called again to verify time of arrival, arrived precisely on time and completed the job successfully.",
    rating: 5.0,
  },
  {
    id: 2,
    name: "Jane Doe",
    location: "Arlington, VA",
    description:
      "Technician was prompt, courteous, and knowledgable. Dispatcher gave a 1 hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
    rating: 5.0,
  },
  {
    id: 3,
    name: "John Smith",
    location: "Bethesda, MD",
    description:
      "Technician was prompt, courteous, and knowledgable. Dispatcher gave a 1 hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
    rating: 5.0,
  },
  {
    id: 4,
    name: "Emily Johnson",
    location: "Silver Spring, MD",
    description:
      "Technician was prompt, courteous, and knowledgable. Dispatcher gave a 1 hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
    rating: 5.0,
  },
  {
    id: 5,
    name: "Michael Brown",
    location: "Falls Church, VA",
    description:
      "Technician was prompt, courteous, and knowledgable. Dispatcher gave a 1 hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
    rating: 4.0,
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length
    );
  };

  return (
    <section className="text-center py-10 bg-gradient-to-b from-white via-[#E6F7F2] to-white">
      <h2 className="text-xl md:text-3xl font-bold text-center text-primary">
        Reviews
      </h2>
      <p className="text-gray-600 text-center mt-2 sm:mb-6">
        Find Out why our clients trust us with their needs!
      </p>
      <div className="py-10  px-10">
        <div className=" bg-white border-4 border-[#23643d] shadow-xl shadow-gray-500 rounded-md px-2 sm:px-14 py-8 max-w-6xl mx-auto flex flex-col  lg:flex-row gap-8 bg-gradient-to-b from-white via-[#E6F7F2] to-white ">
          <div className="w-full">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {reviews.map((review) => (
                  <div key={review.id} className="flex-none w-full p-4">
                    <div className="flex justify-between lg:justify-normal gap-28 items-center p-6">
                      <div className="hidden lg:block">
                        <Image
                          width={500}
                          height={500}
                          src="/header/logo.svg"
                          alt="A2Z Logo"
                          className="h-52 w-52"
                        />
                      </div>
                      <div className="max-w-xl">
                        <PiQuotesLight
                          className="text-primary font-bold text-4xl"
                          style={{ transform: "rotate(180deg) " }}
                        />
                        <div className=" md:p-8">
                          <div className="flex justify-between mb-4">
                            <div>
                              <span className="text-black ">{review.name}</span>
                              <span className="text-gray-600">
                                {" "}
                                - {review.location}
                              </span>{" "}
                            </div>
                            <div>
                              {review.rating >= 4 ? (
                                <span>
                                  {Array.from(
                                    { length: Math.round(review.rating) },
                                    (_, index) => (
                                      <span
                                        key={index}
                                        className="text-yellow-500"
                                      >
                                        ★
                                      </span>
                                    )
                                  )}
                                  {review.rating % 1 !== 0 && (
                                    <span className="text-yellow-500">☆</span>
                                  )}
                                </span>
                              ) : null}
                            </div>
                          </div>
                          <h3 className="font-bold text-left text-primary text-xl mb-2">
                            Amazing Customer Service
                          </h3>
                          <p className="text-gray-500 text-left">
                            {review.description}
                          </p>
                        </div>
                        <div className="flex justify-end">
                          <PiQuotesLight className="text-primary font-bold text-4xl mb-3" />
                        </div>
                        <div className="flex space-x-2 ml-7">
                          {Array.from(
                            { length: reviews.length },
                            (_, index) => (
                              <span
                                key={index}
                                onClick={index === 0 ? prevReview : nextReview}
                                className={` text-white cursor-pointer`} 
                              >
                                {currentIndex === index ? (
                                  <img
                                    src="/home/icons/active.png" 
                                    alt="Active Slide Indicator"
                                    className="" 
                                  />
                                ) : (
                                  <img
                                  src="/home/icons/active1.png" 
                                    alt="Inactive Slide Indicator"
                                    className="" 
                                  />
                                )}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-3">
        <Link href="/reviews" className="bg-primary px-3 py-2 text-white rounded-sm">View All Reviews</Link>
      </div>
    </section>
  );
}
