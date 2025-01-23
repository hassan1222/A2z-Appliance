// 'use client'
// import { useState, useEffect, useRef } from "react";

// export default function AssetLoader({ children }) {
//   const [isLoading, setIsLoading] = useState(true);
//   const videoRef = useRef(null);
//   const [videoLoaded, setVideoLoaded] = useState(false);

//   useEffect(() => {
//     const checkAssetsLoaded = () => {
//       const images = document.querySelectorAll('img');
//       const imagePromises = Array.from(images).map(img => {
//         if (img.complete) {
//           return Promise.resolve();
//         } else {
//           return new Promise(resolve => {
//             img.onload = resolve;
//             img.onerror = resolve; // Handle error cases as well
//           });
//         }
//       });

//       Promise.all(imagePromises)
//         .then(() => {
//           setIsLoading(false);
//         })
//         .catch(() => {
//           // If some images fail to load, still hide loader after timeout
//           setTimeout(() => setIsLoading(false), 5000);
//         });
//     };

//     // Start checking only after video is loaded
//     if (videoLoaded) {
//       checkAssetsLoaded();
//     }
//   }, [videoLoaded]);

//   // Handle video loading
//   useEffect(() => {
//     if (videoRef.current) {
//       videoRef.current.play().catch(() => {
//         // Fallback if autoplay fails
//         setVideoLoaded(true);
//       });
//     }
//   }, []);

//   return (
//     <>
//       {isLoading && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
//           <video 
//             ref={videoRef}
//             autoPlay 
//             loop 
//             muted 
//             playsInline 
//             onCanPlay={() => setVideoLoaded(true)}
//             className="w-full h-full object-cover opacity-50"
//           >
//             <source src="/home/logo.mp4" type="video/mp4" />
//           </video>
//         </div>
//       )}
      
//       <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
//         {children}
//       </div>
//     </>
//   );
// }