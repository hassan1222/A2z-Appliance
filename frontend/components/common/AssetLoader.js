'use client'
import { useState, useEffect, useRef } from "react";

export default function AssetLoader({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef(null);
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [minimumTimeElapsed, setMinimumTimeElapsed] = useState(false);
  const heroImageChecked = useRef(false);

  // Check for hero image loading
  useEffect(() => {
    const checkHeroImage = () => {
      if (heroImageChecked.current) return;
      
      const heroImage = document.querySelector('.relative.z-10 img[sizes="100vw"]');
      
      if (!heroImage) {
        // If no hero image found after 2 attempts, continue anyway
        if (heroImageChecked.current) {
          setHeroImageLoaded(true);
        }
        return;
      }

      heroImageChecked.current = true;

      if (heroImage.complete && heroImage.naturalWidth !== 0) {
        setHeroImageLoaded(true);
      } else {
        heroImage.onload = () => setHeroImageLoaded(true);
        heroImage.onerror = () => {
          console.error('Hero image failed to load');
          setHeroImageLoaded(true);
        };
      }
    };

    // Check immediately
    checkHeroImage();

    // Check again after a brief moment to catch any dynamic rendering
    const timeoutId = setTimeout(checkHeroImage, 100);

    // Fallback timeout in case something goes wrong
    const fallbackId = setTimeout(() => {
      if (!heroImageLoaded) {
        console.warn('Hero image load timed out');
        setHeroImageLoaded(true);
      }
    }, 5000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(fallbackId);
    };
  }, [heroImageLoaded]);

  // Handle video loading and minimum time
  useEffect(() => {
    if (!videoRef.current) {
      setVideoStarted(true);
      return;
    }

    const handleVideoStart = () => setVideoStarted(true);
    const handleVideoError = () => {
      console.error('Video loading failed');
      setVideoStarted(true);
    };

    videoRef.current.addEventListener('playing', handleVideoStart);
    videoRef.current.addEventListener('error', handleVideoError);

    // Set minimum time elapsed after 7 seconds
    const minimumTimeTimeout = setTimeout(() => {
      setMinimumTimeElapsed(true);
    }, 7000);

    // Preload the video
    videoRef.current.preload = 'auto';
    
    const playVideo = async () => {
      try {
        await videoRef.current.play();
      } catch (error) {
        console.error('Video autoplay failed:', error);
        setVideoStarted(true);
      }
    };
    
    playVideo();

    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('playing', handleVideoStart);
        videoRef.current.removeEventListener('error', handleVideoError);
      }
      clearTimeout(minimumTimeTimeout);
    };
  }, []);

  // Only hide loader when all conditions are met
  useEffect(() => {
    if (heroImageLoaded && videoStarted && minimumTimeElapsed) {
      setIsLoading(false);
    }
  }, [heroImageLoaded, videoStarted, minimumTimeElapsed]);

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
          <video 
            ref={videoRef}
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/home/logo.mp4" type="video/mp4" />
          </video>
        </div>
      )}
      <div className={isLoading ? 'hidden' : 'block'}>
        {children}
      </div>
    </>
  );
}