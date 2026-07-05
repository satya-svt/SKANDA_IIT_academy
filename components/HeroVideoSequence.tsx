"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type MediaItem = 
  | { type: 'video'; src: string }
  | { type: 'image'; src: string; durationMs: number };

const mediaSequence: MediaItem[] = [
  { type: 'video', src: "/videos/DJI_0822.MP4" },
  { type: 'video', src: "/videos/DJI_0017.MOV" },
  { type: 'video', src: "/videos/DJI_0821.MP4" },
  { type: 'image', src: "/images/DJI_0731_compressed.JPG", durationMs: 6000 },
  { type: 'video', src: "/videos/DJI_0030.MOV" },
  { type: 'video', src: "/videos/DJI_0031.MOV" },
  { type: 'video', src: "/videos/DJI_0032.MOV" },
  { type: 'video', src: "/videos/DJI_0829.MP4" },
];

const FADE_DURATION = 1.0; 

export function HeroVideoSequence() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [activeLayer, setActiveLayer] = useState<'A' | 'B'>('A');
  const [isMounted, setIsMounted] = useState(false);
  
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  
  // Refs for bulletproof state access in timeouts/callbacks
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
    const initialMedia = mediaSequence[0];
    if (initialMedia.type === 'video' && videoARef.current) {
      videoARef.current.play().catch(e => console.error("Auto-play prevented", e));
    }
  }, []);

  const transitionToNext = useCallback((currentLayer: 'A' | 'B') => {
    const nextLayer = currentLayer === 'A' ? 'B' : 'A';
    const nextVideoRef = nextLayer === 'A' ? videoARef.current : videoBRef.current;
    
    // Check if next media is video, and play it
    const nextMedia = mediaSequence[nextLayer === 'A' ? currentIndexRef.current : nextIndexRef.current];
    if (nextMedia?.type === 'video' && nextVideoRef) {
       nextVideoRef.play().catch(e => console.error("Auto-play prevented", e));
    }
    
    setActiveLayer(nextLayer);
    
    // Prepare the upcoming media on the layer that just finished
    setTimeout(() => {
        globalIndexRef.current = (globalIndexRef.current + 1) % mediaSequence.length;
        const prepIndex = (globalIndexRef.current + 1) % mediaSequence.length;
        if (currentLayer === 'A') {
            setCurrentIndex(prepIndex);
        } else {
            setNextIndex(prepIndex);
        }
    }, FADE_DURATION * 1000 + 500);
  }, []);

  // Effect to handle image durations automatically
  useEffect(() => {
    // Only run this when the active layer changes
    const currentMediaIndex = activeLayer === 'A' ? currentIndexRef.current : nextIndexRef.current;
    const currentMedia = mediaSequence[currentMediaIndex];
    
    if (currentMedia.type === 'image') {
      const timer = setTimeout(() => {
        transitionToNext(activeLayer);
      }, currentMedia.durationMs - (FADE_DURATION * 1000));
      return () => clearTimeout(timer);
    }
  }, [activeLayer, transitionToNext]); 

  const handleTimeUpdate = (layer: 'A' | 'B') => {
    if (activeLayerRef.current !== layer) return;
    
    const video = layer === 'A' ? videoARef.current : videoBRef.current;
    if (!video) return;
    
    if (video.duration && video.currentTime >= video.duration - FADE_DURATION) {
      transitionToNext(layer);
    }
  };

  const renderMedia = (layer: 'A' | 'B', index: number, ref: React.RefObject<HTMLVideoElement | null>) => {
    const media = mediaSequence[index];
    const isActive = activeLayer === layer;
    const opacityClass = isMounted && isActive ? 'opacity-50' : 'opacity-0';
    
    // Cinematic scale animation when active
    const scaleClass = isActive ? 'scale-105 transition-transform duration-[10000ms] ease-out' : 'scale-100 transition-none';

    if (media.type === 'video') {
      return (
        <video
          ref={ref}
          src={media.src}
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${opacityClass}`}
          onTimeUpdate={() => handleTimeUpdate(layer)}
        />
      );
    } else {
      return (
        <div className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${opacityClass}`}>
            <img 
              src={media.src} 
              alt="Background" 
              className={`w-full h-full object-cover ${scaleClass}`}
            />
        </div>
      );
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
      {renderMedia('A', currentIndex, videoARef)}
      {renderMedia('B', nextIndex, videoBRef)}
    </div>
  );
}
