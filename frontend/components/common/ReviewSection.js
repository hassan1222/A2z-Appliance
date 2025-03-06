"use client";
import React from "react";
import ReviewCard from "@/components/common/ReviewCard";
import reviews from "../../reviews/reviews";

export default function ReviewSection({ reviewIndices = [] }) {
  const displayReviews = reviewIndices.map(index => reviews[index]).filter(Boolean);

  return (
    <div className="bg-[#E6F7F2] py-10 px-6 flex flex-col">
      <h2 className="text-2xl lg:text-3xl text-center font-bold text-primary mb-8 md:mb-14">
        Reviews
      </h2>

      <div className="py-6">
        <div className="container mx-auto sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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
