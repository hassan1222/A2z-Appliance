'use client'
import { useState, useEffect } from "react";

// Create a global cache to store preloaded images
export const preloadedImageCache = new Map();

const PRELOAD_IMAGES = [
  '/home/Hero.webp',
  '/home/contact-form.jpg',
  '/home/about.svg',
  '/home/Appliances.webp',
  '/home/Dishwasher.webp',
  '/home/garbage-disposal.webp',
  '/home/HVAC.webp',
  '/home/Refridgerator.webp',
  '/home/Electric_Stove.webp',
  '/home/Microwave.webp',
  '/home/Washer.webp',
  '/blog/blog.svg',
  '/home/Reviews.webp',
  '/blog/blog-mob-2.webp',
  '/home/home-sm-2.webp'

];

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';

export default function AssetLoader({ children }) {
  const [imagesPreloaded, setImagesPreloaded] = useState(false);

  useEffect(() => {
    const preloadImages = async () => {
      try {
        const imagePromises = PRELOAD_IMAGES.map(async (src) => {
          const fullUrl = `${baseUrl}${src}`;
          const response = await fetch(fullUrl);
          const blob = await response.blob();
          
          // Store the blob in cache with the original path as key
          preloadedImageCache.set(src, blob);
          
          // Create and load image to ensure it's in browser cache
          return new Promise((resolve) => {
            const img = new Image();
            const objectUrl = URL.createObjectURL(blob);
            img.onload = () => {
              resolve();
              // Clean up object URL after image is loaded
              URL.revokeObjectURL(objectUrl);
            };
            img.src = objectUrl;
          });
        });

        await Promise.all(imagePromises);
        setImagesPreloaded(true);
      } catch (error) {
        console.error('Error preloading images:', error);
        setImagesPreloaded(true);
      }
    };

    preloadImages();

    // Cleanup function
    return () => {
      preloadedImageCache.forEach((blob, key) => {
        URL.revokeObjectURL(key);
      });
    };
  }, []);

  return (
    <div className={`transition-opacity duration-300 ${imagesPreloaded ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  );
}
