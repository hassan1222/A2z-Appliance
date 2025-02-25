"use client";
import React  from 'react'
import HeroSec from '@/components/common/HeroSec'
import BlogSection from '@/components/home/BlogsSection'
import useIsMobile from '../utils/hooks/useIsMobile';
export default function page() {
  const isMobile = useIsMobile();
  return (
    <div>
        <HeroSec imageUrl={isMobile ? "/blog/blog-mob-2.webp" :"/blog/blog.svg"} title="Our Latest News and Articles" subtitle="We Fix all Brands, From A to Z!"/>
        <BlogSection allblogs={true}/>
        
    </div>
  )
}
