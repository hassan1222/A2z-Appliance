// 'use client'
// import { useState, useEffect, useRef } from "react";

// // Create a global cache to store preloaded images
// export const preloadedImageCache = new Map();

// const PRELOAD_IMAGES = [
//   '/home/about.svg',
//   '/home/Appliances.webp',
//   '/home/Dishwasher.webp',
//   '/home/garbage-disposal.webp',
//   '/home/HVAC.webp',
//   '/home/Refridgerator.webp',
//   '/home/Electric_Stove.webp',
//   '/home/HeroImage.webp',
//   '/home/Microwave.webp',
//   '/home/Washer.webp',
//   '/home/blog.svg',
//   '/home/Reviews.webp',
// ];

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';

// export default function AssetLoader({ children }) {
//   const [isLoading, setIsLoading] = useState(true);
//   const videoRef = useRef(null);
//   const [heroImageLoaded, setHeroImageLoaded] = useState(false);
//   const [preloadedImages, setPreloadedImages] = useState(false);
//   const [videoStarted, setVideoStarted] = useState(false);
//   const [minimumTimeElapsed, setMinimumTimeElapsed] = useState(false);
//   const heroImageChecked = useRef(false);

//   // Preload all specified SVG images
//   useEffect(() => {
//     const preloadImages = async () => {
//       try {
//         const imagePromises = PRELOAD_IMAGES.map(async (src) => {
//           const fullUrl = `${baseUrl}${src}`;
//           const response = await fetch(fullUrl);
//           const blob = await response.blob();
//           preloadedImageCache.set(src, blob);
//         });

//         await Promise.all(imagePromises);
//         setPreloadedImages(true);
//       } catch (error) {
//         console.error('Error preloading images:', error);
//         setPreloadedImages(true);
//       }
//     };

//     preloadImages();
//   }, []);

//   // Check for hero image loading
//   useEffect(() => {
//     const checkHeroImage = () => {
//       if (heroImageChecked.current) return;
      
//       const heroImage = document.querySelector('.relative.z-10 img[sizes="100vw"]');
      
//       if (!heroImage) {
//         if (heroImageChecked.current) {
//           setHeroImageLoaded(true);
//         }
//         return;
//       }

//       heroImageChecked.current = true;

//       if (heroImage.complete && heroImage.naturalWidth !== 0) {
//         setHeroImageLoaded(true);
//       } else {
//         heroImage.onload = () => setHeroImageLoaded(true);
//         heroImage.onerror = () => {
//           console.error('Hero image failed to load');
//           setHeroImageLoaded(true);
//         };
//       }
//     };

//     checkHeroImage();
//     const timeoutId = setTimeout(checkHeroImage, 100);

//     return () => clearTimeout(timeoutId);
//   }, [heroImageLoaded]);

//   // Modified video handling effect
//   useEffect(() => {
//     if (!videoRef.current) {
//       setVideoStarted(true);
//       return;
//     }

//     const handleVideoStart = () => setVideoStarted(true);
//     const handleVideoError = () => {
//       console.error('Video loading failed');
//       setVideoStarted(true);
//     };

//     // Handle video loop
//     const handleVideoEnded = () => {
//       if (isLoading) {
//         videoRef.current.play(); // Replay if still loading
//       }
//     };

//     videoRef.current.addEventListener('playing', handleVideoStart);
//     videoRef.current.addEventListener('error', handleVideoError);
//     videoRef.current.addEventListener('ended', handleVideoEnded);

//     // Set minimum time
//     const minimumTimeTimeout = setTimeout(() => {
//       setMinimumTimeElapsed(true);
//     }, 7000);

//     videoRef.current.preload = 'auto';
    
//     const playVideo = async () => {
//       try {
//         await videoRef.current.play();
//       } catch (error) {
//         console.error('Video autoplay failed:', error);
//         setVideoStarted(true);
//       }
//     };
    
//     playVideo();

//     return () => {
//       if (videoRef.current) {
//         videoRef.current.removeEventListener('playing', handleVideoStart);
//         videoRef.current.removeEventListener('error', handleVideoError);
//         videoRef.current.removeEventListener('ended', handleVideoEnded);
//       }
//       clearTimeout(minimumTimeTimeout);
//     };
//   }, [isLoading]); 

//   useEffect(() => {
//     if (heroImageLoaded && videoStarted && minimumTimeElapsed && preloadedImages) {
//       setIsLoading(false);
//     }
//   }, [heroImageLoaded, videoStarted, minimumTimeElapsed, preloadedImages]);

//   return (
//     <>
//       {isLoading && (
//         <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
//           <video 
//             ref={videoRef}
//             muted 
//             playsInline
//             loop={true} 
//             preload="auto"
//             className="w-full h-full object-cover"
//           >
//             <source src="/home/logo.mp4" type="video/mp4" />
//           </video>
//         </div>
//       )}
//       <div className={isLoading ? 'hidden' : 'block'}>
//         {children}
//       </div>
//     </>
//   );
// }
