"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const videos = [
  "/videos/about_1.mp4",
  "/videos/about_2.mp4",
];

const FADE_DURATION = 1.0; 

export function AboutVideoSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [activeLayer, setActiveLayer] = useState<'A' | 'B'>('A');
  const [isMounted, setIsMounted] = useState(false);
  
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  
  // Refs for bulletproof state access in timeouts
  const globalIndexRef = useRef(0);
  const activeLayerRef = useRef<'A' | 'B'>('A');
  const currentIndexRef = useRef(0);
  const nextIndexRef = useRef(1);

  // Sync refs with state
  useEffect(() => {
    activeLayerRef.current = activeLayer;
    currentIndexRef.current = currentIndex;
    nextIndexRef.current = nextIndex;
  }, [activeLayer, currentIndex, nextIndex]);

  useEffect(() => {
    setIsMounted(true);
    if (videoARef.current) {
      videoARef.current.play().catch(e => console.error("Auto-play prevented", e));
    }
  }, []);

  const transitionToNext = useCallback((currentLayer: 'A' | 'B') => {
    const nextLayer = currentLayer === 'A' ? 'B' : 'A';
    const nextVideoRef = nextLayer === 'A' ? videoARef.current : videoBRef.current;
    
    if (nextVideoRef) {
       nextVideoRef.play().catch(e => console.error("Auto-play prevented", e));
    }
    
    setActiveLayer(nextLayer);
    
    // Prepare the upcoming media on the layer that just finished
    setTimeout(() => {
        globalIndexRef.current = (globalIndexRef.current + 1) % videos.length;
        const prepIndex = (globalIndexRef.current + 1) % videos.length;
        if (currentLayer === 'A') {
            setCurrentIndex(prepIndex);
        } else {
            setNextIndex(prepIndex);
        }
    }, FADE_DURATION * 1000 + 500);
  }, []);

  const handleTimeUpdate = (layer: 'A' | 'B') => {
    if (activeLayerRef.current !== layer) return;
    
    const video = layer === 'A' ? videoARef.current : videoBRef.current;
    if (!video) return;
    
    if (video.duration && video.currentTime >= video.duration - FADE_DURATION) {
      transitionToNext(layer);
    }
  };

  const renderMedia = (layer: 'A' | 'B', index: number, ref: React.RefObject<HTMLVideoElement | null>) => {
    const src = videos[index];
    const isActive = activeLayer === layer;
    const opacityClass = isMounted && isActive ? 'opacity-100' : 'opacity-0';

    return (
      <video
        ref={ref}
        src={src}
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${opacityClass}`}
        onTimeUpdate={() => handleTimeUpdate(layer)}
      />
    );
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-black overflow-hidden rounded-[2rem]">
      {renderMedia('A', currentIndex, videoARef)}
      {renderMedia('B', nextIndex, videoBRef)}
    </div>
  );
}
