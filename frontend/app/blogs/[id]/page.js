// app/blog/[id]/page.js
import React from "react";
import BlogDetail from "@/components/common/BlogDetail";
import { getSingleBlogs } from "@/api/blog";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const blogId = params.id;
  let blog;
  try {
    blog = await getSingleBlogs(blogId);
  } catch (error) {
    console.error("Error fetching blog:", error);
    notFound();
  }

  if (!blog) {
    notFound();
  }

  return <BlogDetail blog={blog} />;
}

export async function generateMetadata({ params }) {
  const blogId = params.id;
  try {
    const blog = await getSingleBlogs(blogId);
    if (!blog) {
      return {
        title: "Blog Not Found",
        description: "The blog you are looking for does not exist.",
      };
    }
    return {
      title: blog.metaTitle,
      description: blog.metaDescription,
      keywords: blog.metaKeyword,
    };
  } catch (error) {
    console.error("Error generating metadata for blogId:", blogId, error);
    return {
      title: "Blog Not Found",
      description: "The blog you are looking for does not exist.",
    };
  }
}
