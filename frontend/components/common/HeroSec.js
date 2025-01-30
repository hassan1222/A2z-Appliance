"use client";
import React from "react";
import Image from "next/image";
import { preloadedImageCache } from './AssetLoader';

const HeroSec = ({ imageUrl, title, subtitle }) => {
  // Get the base URL depending on environment
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || ''; // Will be empty in dev, full URL in prod

  // Create object URL from preloaded image if available
  const imageSrc = preloadedImageCache.has(imageUrl) 
    ? URL.createObjectURL(preloadedImageCache.get(imageUrl)) 
    : `${baseUrl}${imageUrl}`; // Prepend base URL in production

  return (
    <div className="relative z-10">
      <div className="w-full h-[52vh] sm:h-[90vh]">
        <Image
          src={imageSrc}
          alt={subtitle}
          fill
          // priority={true}
          // quality={75}
          // loading="eager"
          // fetchPriority="high"
          className="object-cover object-center"
          sizes="100vw"
          // placeholder="blur"
          // blurDataURL="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 5'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3Cimage preserveAspectRatio='none' filter='url(%23b)' x='0' y='0' height='100%25' width='100%25' href='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4eHRoaHSQtJSEkLzYvLy0vLi44QjhAOEA4Qi4tMkYwRjlHSUhJZUZITkpNTUpISP/2wBDAQoXFx0aHR4fHUg4SDlJISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k='/%3E%3C/svg%3E"
        />
      </div>
      <div className="absolute bottom-[10%] w-full z-10 text-white px-8 py-5 sm:py-8 bg-opacity-50 bg-green-900">
        <h2 className="md:text-5xl lg:3xl sm:w-2/5 lg:w-[80%]">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default HeroSec;
