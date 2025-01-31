"use client";
import React, { useMemo } from "react";
import Image from "next/image";
import { preloadedImageCache } from './AssetLoader';

const HeroSec = ({ imageUrl, title, subtitle }) => {
  // Create object URL from preloaded image if available using useMemo
  const imageSrc = useMemo(() => {
    if (preloadedImageCache.has(imageUrl)) {
      const blob = preloadedImageCache.get(imageUrl);
      const objectUrl = URL.createObjectURL(blob);
      return objectUrl;
    }
    return imageUrl; // Return the direct path instead of prepending baseUrl
  }, [imageUrl]);

  // Cleanup object URL when component unmounts
  React.useEffect(() => {
    return () => {
      if (imageSrc.startsWith('blob:')) {
        URL.revokeObjectURL(imageSrc);
      }
    };
  }, [imageSrc]);

  return (
    <div className="relative z-10">
      <div className="w-full h-[52vh] sm:h-[90vh]">
        <Image
          src={imageSrc}
          alt={subtitle}
          fill
          priority={true}
          quality={75}
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 85vw"
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${Buffer.from(
            '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="100%" height="100%" fill="#f0f0f0"/></svg>'
          ).toString('base64')}`}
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
