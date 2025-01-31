"use client";
import { useState, useEffect } from "react";
import { PiQuotesLight } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";



export default function Reviews({reviews}) {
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

  const goToReview = (index) => {
    setCurrentIndex(index);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    
    // Get the day and determine suffix
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' :
                   day === 2 || day === 22 ? 'nd' :
                   day === 3 || day === 23 ? 'rd' : 'th';
    
    // Format the date to "Jun 20th, 2020"
    const formattedDate = date.toLocaleDateString('en-US', options).replace(/(\d+)(?=\s)/, `$1${suffix}`);
    return formattedDate;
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
        <div className=" bg-white border-4 border-[#23643d] shadow-xl shadow-gray-500 rounded-3xl px-2 md:px-14 py-8 max-w-6xl mx-auto flex flex-col  lg:flex-row gap-8 bg-gradient-to-b from-white via-[#E6F7F2] to-white ">
          <div className="w-full">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {reviews.map((review) => (
                  <div key={review.id} className="flex-none w-full p-4">
                    <div className="p-1">
                      <div className="relative">
                        <div className=" lg:p-8">
                        <div className="text-gray-600 absolute right-0 top-0 text-right">
                                {" "}
                                <p>{review.location}</p>
                                <p className="text-rigt">{formatDate(review.date)}</p>
                              </div>{" "}
                          <div className="flex justify-between mb-4"> 
                            <div>
                              <span className="text-primary text-left text-2xl font-bold ">{review.name}</span>
                              {review.rating >= 4 ? (
                                <span className="block text-left text-lg">
                                  {Array.from(
                                    { length: Math.round(review.rating) },
                                    (_, index) => (
                                      <span
                                        key={index}
                                        className="text-yellow-500 "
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
                          <h3 className="font-bold text-left text-gray-500 text-xl mb-2">
                            Amazing Customer Service
                          </h3>
                          <p className="text-gray-500 text-left mb-4">
                            {review.description}
                          </p>
                        </div>
                        <div className="flex space-x-2 justify-center">
                          {Array.from(
                            { length: reviews.length },
                            (_, index) => (
                              <span
                                key={index}
                                // onClick={index === 0 ? prevReview : nextReview}
                                onClick={() => goToReview(index)}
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
