"use client";
import { useState, useEffect } from "react";
import { PiQuotesLight } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    description: "They were extremely prompt in replying to the request and very polite. The technician who came was on time, curteous and efficient. He quickly gave a diagnosis (motor dead) and a quote to fix the problem if we did not replace the dryer. We did replace the dryer but we only because of the age of the machine.",
    name: "Kathlee F.",
    location: "Silver Spring, MD",
    rating: 5.0
  },{
  id: 2,
  description: "The company showed up as scheduled, got the symptoms of the problem and quickly diagnosed the problem. He told me up front how much it would cost to fix the problem, depending on what was wrong. He was very professional and showed me what was going on as he was diagnosing the problem. After he finished, he cleaned up the area and was on his way.",
    name: "Andrew O.",
    location: "Woodbridge, VA",
    rating: 5.0
  },
  {
    id: 3,
    description: "Very professional. Delivered proper diagnostic in less than 10 minutes with my washing machine. (The previous repairman from a large repair company in Virginia that I had picked out off the yellow pages was there 1 hour and misdiagnosed the problem). A2Z did a great job and I know where to go in the future.",
    name: "Eliane A.",
    location: "Springfield, VA",
    rating: 5.0
  },
  {
    id: 4,
    description : "Technician was prompt, courteous, and knowledgable. Dispatcher gave a 1 hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
    name: "Lin D.",
    location: "Washington, DC",
    rating: 5.0
  },
  {
    id: 5,
    description: "They were very prompt; kept me advised of what they were doing. Diagnosed the problem with my dishwasher immediately; had the part on their truck and were done in an hour.",
    name: "Linda S.",
    location: "Annandale, VA",
    rating: 5.0
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000); 

    return () => clearInterval(interval); 
  }, [reviews.length]);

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
      <div className="py-10 px-6 sm:px-10">
        <div className=" bg-white border-4 border-[#23643d] shadow-xl shadow-gray-500 rounded-md px-2 sm:px-14 py-8 max-w-6xl mx-auto flex flex-col  lg:flex-row gap-8 bg-gradient-to-b from-white via-[#E6F7F2] to-white ">
          <div className="w-full">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {reviews.map((review) => (
                  <div key={review.id} className="flex-none w-full p-4">
                    <div className="flex justify-between lg:justify-normal gap-28 items-center p-1 sm:p-6">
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
