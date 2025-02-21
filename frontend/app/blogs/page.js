import React from 'react'
import HeroSec from '@/components/common/HeroSec'
import BlogSection from '@/components/home/BlogsSection'

export default function page() {
  return (
    <div>
        <HeroSec imageUrl="/blog/blog.svg" title="Our Latest News and Articles" subtitle="We Fix all Brands, From A to Z!"/>
        <BlogSection allblogs={true}/>
        
    </div>
  )
}
