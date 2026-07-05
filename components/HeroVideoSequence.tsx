"use client";

import { useState, useEffect, useRef } from "react";

const videos = [
  "/videos/DJI_0822.MP4",
  "/videos/DJI_0017.MOV",
  "/videos/DJI_0821.MP4",
  "/videos/DJI_0030.MOV",
  "/videos/DJI_0031.MOV",
  "/videos/DJI_0032.MOV",
  "/videos/DJI_0829.MP4",
];

const FADE_DURATION = 1.0; 

export function HeroVideoSequence() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [activeLayer, setActiveLayer] = useState<'A' | 'B'>('A');
  const [isMounted, setIsMounted] = useState(false);
  
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const globalIndexRef = useRef(0);

  useEffect(() => {
    setIsMounted(true);
    if (videoARef.current) {
      videoARef.current.play().catch(e => console.error("Auto-play prevented", e));
    }
  }, []);

  const handleTimeUpdate = (layer: 'A' | 'B') => {
    const video = layer === 'A' ? videoARef.current : videoBRef.current;
    const nextVideo = layer === 'A' ? videoBRef.current : videoARef.current;
    
    if (!video || !nextVideo) return;
    
    if (video.duration && video.currentTime >= video.duration - FADE_DURATION) {
      if (activeLayer === layer) {
        nextVideo.play().catch(e => console.error("Auto-play prevented", e));
        setActiveLayer(layer === 'A' ? 'B' : 'A');
        
        setTimeout(() => {
            globalIndexRef.current = (globalIndexRef.current + 1) % videos.length;
            const prepIndex = (globalIndexRef.current + 1) % videos.length;
            if (layer === 'A') {
                setCurrentIndex(prepIndex);
            } else {
                setNextIndex(prepIndex);
            }
        }, FADE_DURATION * 1000 + 500); 
      }
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
      <video
        ref={videoARef}
        src={videos[currentIndex]}
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isMounted && activeLayer === 'A' ? 'opacity-50' : 'opacity-0'}`}
        onTimeUpdate={() => handleTimeUpdate('A')}
      />
      <video
        ref={videoBRef}
        src={videos[nextIndex]}
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isMounted && activeLayer === 'B' ? 'opacity-50' : 'opacity-0'}`}
        onTimeUpdate={() => handleTimeUpdate('B')}
      />
    </div>
  );
}
