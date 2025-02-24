"use client";

import React from "react";
import HeroSec from "./HeroSec";
import Head from "next/head";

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
        <h2 className="text-3xl md:text-4xl font-bold text-primary">{blog.title}</h2>
        <p className="text-gray-700 text-lg leading-relaxed">{blog.description}</p>
        <h3 className="text-lg font-bold">Conclusion</h3>
        <p
          className="text-gray-700 text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: blog.fullContent }}
        ></p>
      </div>
    </div>
  );
}
