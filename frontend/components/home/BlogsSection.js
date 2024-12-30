import React from "react";
import BlogCard from "../common/BlogCard";
import Link from "next/link";

const blogs = [
  {
    image: "/blog/blog1.png",
    badge: "Dryer",
    title: "The Essential Guide to Refrigerators",
    description: "Refrigerators keep food fresh. This guide covers functions, issues, and repairs.",
  },
  {
    image: "/blog/blog2.png",
    badge: "Dryer",
    title: "The Ultimate Guide to Washers & Dryers",
    description: "Essential tips and repairs for maintaining washers and dryers efficiently.",
  },
  {
    image: "/blog/blog3.png",
    badge: "Dryer",
    title: "The Ultimate Guide to Garbage Disposals",
    description: "Garbage disposals efficiently handle kitchen food waste.",
  },
];

const BlogSection = () => {
  return (
    <section className="bg-[#e6f7f2] py-8 sm:py-16 ">
      <div className="container mx-auto px-10 lg:px-16">
        <h2 className="text-center text-2xl  md:text-3xl font-bold text-primary mb-8">
          Our Latest News & Articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3  gap-8">
          {blogs.map((blog, index) => (
            <BlogCard
              key={index}
              image={blog.image}
              badge={blog.badge}
              title={blog.title}
              description={blog.description}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/blogs"
            className="text-primary font-semibold hover:underline"
          >
            Read all blog posts
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
