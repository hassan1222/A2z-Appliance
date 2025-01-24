'use client'
import { useState,useEffect } from "react";


export default function AssetLoader({ children }) {
    const [isLoading, setIsLoading] = useState(true);

    const [videoError, setVideoError] = useState(false);
  
    useEffect(() => {
      const checkAssetsLoaded = () => {
        const images = document.querySelectorAll('img');
        
        const allImagesLoaded = Array.from(images).every(img => img.complete);
  
        if (allImagesLoaded) {
          setIsLoading(false);
        } else {
          setTimeout(checkAssetsLoaded, 100);
        }
      };
  
      window.addEventListener('load', checkAssetsLoaded);
      checkAssetsLoaded();
  
      return () => {
        window.removeEventListener('load', checkAssetsLoaded);
      };
    }, []);
  
    return (
      <>
        {isLoading ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-50"
              onError={() => setVideoError(true)} 
            >
              <source src="/home/logo.mp4" type="video/mp4" />
            </video>
            {videoError && <div className="text-white">Video failed to load.</div>}
          </div>
        ) : null}
        
        {!isLoading && children}
      </>
    );
  }