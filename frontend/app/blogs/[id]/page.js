import React from 'react';
import BlogDetail from '@/components/common/BlogDetail';
import { getSingleBlogs } from '@/api/blog';

export default async function Page({ params }) {
  const blogId = params.id;
  // Fetch the blog data on the server
  const blog = await getSingleBlogs(blogId);
  return <BlogDetail blog={blog} />;
}

export async function generateMetadata({ params }) {
  const blogId = params.id;
  try {
    const blog = await getSingleBlogs(blogId);
    return {
      title: blog.metaTitle,
      description: blog.metaDescription,
      keywords: blog.metaKeyword,
    };
  } catch (error) {
    console.error("Error generating metadata for blogId:", blogId, error);
    return {
      title: "Error - Blog",
      description: "There was an error fetching the blog details.",
    };
  }
}
