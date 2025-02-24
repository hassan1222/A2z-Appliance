"use client";
import React from "react";
import BlogCard from "../common/BlogCard";
import Link from "next/link";
import parse from "html-react-parser";
import { useState, useEffect } from "react";
import { RiArrowRightDoubleLine, RiArrowLeftDoubleFill } from "react-icons/ri";
import { getAllBlogs } from "../../api/blog";

const BlogSection = ({ allblogs }) => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = allblogs ? 9 : 3;
  useEffect(() => {
    fetchFeaturedBlogs();
  }, []);

  const fetchFeaturedBlogs = async () => {
    const result = await getAllBlogs(page, limit);
    try {
      setIsLoading(true);
      setBlogs(result.blogs);
      setTotalPages(result.totalPages);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };
  function replaceSpaces(str) {
    return str.replace(/[\s\/]+/g, "-");
  }

  return (
    <section className="bg-gradient-to-b from-white to-[#E6F7F2] py-8 sm:py-16 ">
      <div className="container mx-auto px-10 lg:px-16">
        <h2 className="text-center text-xl   md:text-3xl font-bold text-primary mb-8">
          Our Latest News & Articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3  gap-8">
          {blogs.map((blog, index) => (
            <BlogCard
              key={index}
              // link={`/blogs/${blog._id}`}
              // image={blog.headerImage}
              // alt={parse(blog.title)}
              // badge={blog.categories}
              // title={parse(blog.title)}
              link={`/blogs/${replaceSpaces(blog.slug)}`}
              badge={blog.categories.map((category) => category)}
              image={blog.headerImage}
              title={blog.title}
              description={blog.description}
            />
          ))}
        </div>
        {allblogs ? (
          <div className="flex justify-center items-center space-x-2 mt-8">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 rounded-md disabled:opacity-50 "
            >
              <RiArrowLeftDoubleFill />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <button
                  key={number}
                  onClick={() => setPage(number)}
                  className={`px-3 py-1 rounded-full ${
                    page === number
                      ? "bg-primary text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {number}
                </button>
              )
            )}

            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 rounded-md disabled:opacity-50 "
            >
              <RiArrowRightDoubleLine />
            </button>
          </div>
        ) : (
          <div className="text-center mt-8">
            <Link
              href="/blogs"
              className="text-primary font-semibold hover:underline"
            >
              Read all blog posts
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
