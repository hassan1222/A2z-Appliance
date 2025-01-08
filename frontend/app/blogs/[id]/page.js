import React from 'react'
import BlogDetail from '@/components/common/BlogDetail';
import { getSingleBlogs } from '@/api/blog';

export default async function Page({ params }) {
  const { blogId } = await params; 
  return (
    <>
      <BlogDetail id={blogId}/>
    </>
  )
}

// export async function generateMetadata({ params }) {
//   const { blogId } = await params; 
//   try {
//     const blog = await getSingleBlogs(blogId); 

//     return {
//       title: blog.metaTitle || "Default Blog Title",
//       description: blog.metaDescription || "Default blog description",
//       keywords: blog.metaKeywords || "Default blog keywords",
//     };
//   } catch (error) {
//     console.error("Error generating metadata for blogId:", blogId, error);
//     return {
//       title: "Error - Blog",
//       description: "There was an error fetching the blog details.",
//     };
//   }
// }

