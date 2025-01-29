"use client";
import HeroSec from "@/components/common/HeroSec";
import React, { useState, useEffect , useMemo} from "react";
import ReviewCard from "@/components/common/ReviewCard";
import reviews from "../../reviews/reviews";
import { RiArrowLeftDoubleFill, RiArrowRightDoubleLine } from "react-icons/ri";
import Link from "next/link";

export default function Reviews() {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFilter, setCurrentFilter] = useState("all");
  const reviewsPerPage = 9;

  const totalPages = Math.ceil(reviews.length / reviewsPerPage);

  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;

  const filteredAndSortedReviews = useMemo(() => {
    let processedReviews = [...reviews];

    // Filter for 5-star ratings by default
    if (currentFilter === "all") {
      processedReviews = processedReviews.filter(review => review.rating === 5.0);
    }

    // Apply sorting for "newest"
    if (currentFilter === "newest") {
      processedReviews.sort((a, b) => {
        const dateA = new Date(a.date.split('/').reverse().join('/')); // Convert to YYYY/MM/DD
        const dateB = new Date(b.date.split('/').reverse().join('/')); // Convert to YYYY/MM/DD
        return dateB - dateA; // Sort in descending order
      });
    }

    return processedReviews
  }, [currentFilter, currentPage, reviews]);

  const displayReviews = filteredAndSortedReviews.slice(indexOfFirstReview, indexOfLastReview);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const renderPageNumbers = () => {
    const pageNumbers = [];
    let startPage = 1;
    let endPage = totalPages;

    if (totalPages > 6) {
      if (currentPage <= 3) {
        startPage = 1;
        endPage = 6;
      } else if (currentPage > totalPages - 3) {
        startPage = totalPages - 5;
        endPage = totalPages;
      } else {
        startPage = currentPage - 2;
        endPage = currentPage + 3;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`px-3 py-1 rounded-full ${
            currentPage === i
              ? "bg-primary text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {i}
        </button>
      );
    }

    return pageNumbers;
  };

  return (
    <div>
      <HeroSec
        imageUrl="/home/Reviews.webp"
        title="What our customers say about us"
        subtitle="We Fix all Brands, From A to Z!"
      />
      <div className="py-10 px-6 max-w-[90%] mx-auto">
        <h2 className=" text-2xl lg:text-4xl font-bold text-primary">
          5-star reviews, 5-star service—every single time!
        </h2>
      </div>
      <div className="bg-gradient-to-b from-white via-[#BFD7C8] to-white">
        <div className="py-6 max-w-[90%] mx-auto ">
          <div className="container mx-auto sm:px-10 ">
            <div className="flex justify-end items-center mb-4">
              <label className="mr-2">Sort By</label>
              <select
                value={currentFilter}
                onChange={(e) => {
                  setCurrentFilter(e.target.value);
                }}
                className="border rounded p-2"
              >
                <option value="all">All</option>
                <option value="newest">Newest</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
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
      <div className="flex justify-center items-center my-8 space-x-1 sm:space-x-4">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="disabled:opacity-50"
        >
          <RiArrowLeftDoubleFill className="text-3xl text-primary hover:text-gray-900" />
        </button>
        {renderPageNumbers()}

        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="disabled:opacity-50"
        >
          <RiArrowRightDoubleLine className="text-3xl text-primary hover:text-gray-900" />
        </button>
      </div>
      <div className="py-10 px-6 max-w-[90%] mx-auto">
        <p className="text-primary text-lg font-bold leading-relaxed">
          Our glowing reviews on HomeAdvisor speak for themselves—real
          customers, real satisfaction. At A2Z Appliance Services, we&apos;re
          committed to delivering impeccable repairs you can count on every
          time! View these reviews on <Link className="underline" href="https://www.homeadvisor.com/rated.A2ZApplianceService.16125080.html" target="_blank">HomeAdvisor</Link>
        </p>
      </div>
    </div>
  );
}
