"use client";

import React from "react";
import HeroSec from "./HeroSec";
import Head from "next/head";
import parse from "html-react-parser";


export default function BlogDetail({ blog }) {
  if (!blog) {
    return <div className="text-center py-8">Blog not found</div>;
  }

  return (
    <div>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
      </Head>

      <HeroSec
        imageUrl={blog.headerImage || null}
        title={blog.title}
        subtitle={blog.alt}
      />

      <div className="py-10 px-6 max-w-[87%] mx-auto lg:py-16 space-y-7">
        {/* <h2 className="text-3xl md:text-4xl font-bold text-primary">
          {blog.title}
        </h2> */}
        {/* <p className="text-gray-700 text-lg leading-relaxed">{blog.description}</p> */}
        {/* <h3 className="text-lg font-bold">Conclusion</h3> */}
        {/* <p
          className="text-gray-700 text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: blog.fullContent }}
        ></p> */}

        <div
          className="space-y-6 text-gray-700 prose
          prose-h2:text-2xl prose-h2:font-bold prose-h2:my-4
          prose-h3:text-xl prose-h3:font-bold prose-h3:my-3
          prose-h4:text-lg prose-h4:font-bold prose-h4:my-2
          prose-h5:text-base prose-h5:font-bold prose-h5:my-2
          prose-h6:text-sm prose-h6:font-bold prose-h6:my-2
          prose-a:text-blue-500 prose-a:no-underline hover:prose-a:underline
          max-w-none"
        >
          {parse(blog.fullContent)}
        </div>
      </div>
    </div>
  );
}
