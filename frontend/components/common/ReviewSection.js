/* eslint-disable react/jsx-no-undef */
"use client";
import React from "react";
import ReviewCard from "@/components/common/ReviewCard";
import reviews from "../../reviews/reviews";

export default function ReviewSection() {
  const displayReviews = reviews.slice(0, 2);

  return (
    <div className="py-10 px-6 max-w-[90%] flex flex-col">
      <h2 className="text-2xl lg:text-4xl text- font-bold text-primary mb-6">
        Reviews
      </h2>

      <div className="bg-gradient-to-b from-white via-[#BFD7C8] to-white py-6">
        <div className="container mx-auto sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayReviews.map((item, index) => (
              <ReviewCard
                key={index}
                date={item.date}
                name={item.name}
                location={item.location}
                message={item.text}
                reviews={item.rating}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
