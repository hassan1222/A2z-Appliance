"use client";
import { useState } from "react";
import { PiQuotesLight } from "react-icons/pi";

const ReviewCard = ({ date, name, location, message, reviews }) => {
  const [showFullReview, setShowFullReview] = useState(false);

  const toggleFullReview = () => {
    setShowFullReview(!showFullReview);
  };

  return (
    <>
      <div className="bg-white shadow-xl shadow-gray-400 flex flex-col justify-between rounded-lg p-6  h-[350px]">
        <div className="flex items-center justify-between ">
          <div>
            <p className="text-gray-500 bg-[#DEFCF2] px-3 py-1 rounded-full">
              {location}
            </p>
          </div>
          {/* <p className="text-gray-500">{date}</p> */}
        </div>
        <div className="mt-4">
          <PiQuotesLight
            className="text-primary font-bold text-xl mb-3"
            style={{ transform: "rotate(180deg) " }}
          />
          <div className="mb-4">
            <p className="text-gray-700 text-center">
              {message.length > 150 ? `${message.slice(0, 150)}...` : message}
              {message.length > 150 && (
                <button
                  onClick={toggleFullReview}
                  className="text-blue-500 hover:text-blue-700 inline-block focus:outline-none"
                >
                  learn more
                </button>
              )}
            </p>
          </div>
          <div className="flex justify-end">
            <PiQuotesLight className="text-primary font-bold text-xl mb-3" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-primary ">{name}</h3>
          <h3 className="text-lg font-medium">
            {reviews >= 4 ? (
              <span>
                {Array.from({ length: Math.floor(reviews) }, (_, index) => (
                  <span key={index} className="text-yellow-500">
                    ★
                  </span>
                ))}
                {reviews % 1 !== 0 && (
                  <span className="text-yellow-500">☆</span> 
                )}
                {reviews < 5 && reviews % 1 === 0 && (
                  <span className="text-gray-300">☆</span> 
                )}
              </span>
            ) : null}
          </h3>
        </div>
      </div>
      {showFullReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-10 rounded-lg max-w-md w-full relative">
            <button
              onClick={toggleFullReview}
              className="absolute top-4 right-6 text-gray-600 hover:text-gray-900"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4 text-primary">
              {name}&apos;s Review
            </h2>
            <p className="text-gray-700">{message}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ReviewCard;
