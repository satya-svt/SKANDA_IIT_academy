"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export type MediaItem = 
  | { type: 'video'; src: string }
  | { type: 'image'; src: string; durationMs: number };

interface EventsMediaSliderProps {
  sequence: MediaItem[];
}

const FADE_DURATION = 1.0; 

export function EventsMediaSlider({ sequence }: EventsMediaSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1 % sequence.length);
  const [activeLayer, setActiveLayer] = useState<'A' | 'B'>('A');
  const [isMounted, setIsMounted] = useState(false);
  
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  
  // Refs for bulletproof state access in timeouts/callbacks
  const globalIndexRef = useRef(0);
  const activeLayerRef = useRef<'A' | 'B'>('A');
  const currentIndexRef = useRef(0);
  const nextIndexRef = useRef(1 % sequence.length);

  // Sync refs with state
  useEffect(() => {
    activeLayerRef.current = activeLayer;
    currentIndexRef.current = currentIndex;
    nextIndexRef.current = nextIndex;
  }, [activeLayer, currentIndex, nextIndex]);

  useEffect(() => {
    setIsMounted(true);
    if (!sequence || sequence.length === 0) return;
    
    const initialMedia = sequence[0];
    if (initialMedia.type === 'video' && videoARef.current) {
      videoARef.current.play().catch(e => console.error("Auto-play prevented", e));
    }
  }, [sequence]);

  const transitionToNext = useCallback((currentLayer: 'A' | 'B') => {
    if (!sequence || sequence.length <= 1) return;
    
    const nextLayer = currentLayer === 'A' ? 'B' : 'A';
    const nextVideoRef = nextLayer === 'A' ? videoARef.current : videoBRef.current;
    
    // Check if next media is video, and play it
    const nextMedia = sequence[nextLayer === 'A' ? currentIndexRef.current : nextIndexRef.current];
    if (nextMedia?.type === 'video' && nextVideoRef) {
       nextVideoRef.play().catch(e => console.error("Auto-play prevented", e));
    }
    
    setActiveLayer(nextLayer);
    
    // Prepare the upcoming media on the layer that just finished
    setTimeout(() => {
        globalIndexRef.current = (globalIndexRef.current + 1) % sequence.length;
        const prepIndex = (globalIndexRef.current + 1) % sequence.length;
        if (currentLayer === 'A') {
            setCurrentIndex(prepIndex);
        } else {
            setNextIndex(prepIndex);
        }
    }, FADE_DURATION * 1000 + 500);
  }, [sequence]);

  // Effect to handle image durations automatically
  useEffect(() => {
    if (!sequence || sequence.length <= 1) return;
    
    // Only run this when the active layer changes
    const currentMediaIndex = activeLayer === 'A' ? currentIndexRef.current : nextIndexRef.current;
    const currentMedia = sequence[currentMediaIndex];
    
    if (currentMedia && currentMedia.type === 'image') {
      const timer = setTimeout(() => {
        transitionToNext(activeLayer);
      }, currentMedia.durationMs - (FADE_DURATION * 1000));
      return () => clearTimeout(timer);
    }
  }, [activeLayer, transitionToNext, sequence]); 

  const handleTimeUpdate = (layer: 'A' | 'B') => {
    if (activeLayerRef.current !== layer) return;
    if (!sequence || sequence.length <= 1) return;
    
    const video = layer === 'A' ? videoARef.current : videoBRef.current;
    if (!video) return;
    
    if (video.duration && video.currentTime >= video.duration - FADE_DURATION) {
      transitionToNext(layer);
    }
  };

  const renderMedia = (layer: 'A' | 'B', index: number, ref: React.RefObject<HTMLVideoElement | null>) => {
    if (!sequence || sequence.length === 0) return null;
    
    const media = sequence[index];
    const isActive = activeLayer === layer;
    
    // Use opacity-100 for clear visibility
    const opacityClass = isMounted && isActive ? 'opacity-100' : 'opacity-0';
    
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

  if (!sequence || sequence.length === 0) return null;

  return (
    <div className="absolute inset-0 w-full h-full bg-black overflow-hidden group-hover:scale-105 transition-transform duration-700 ease-in-out">
      {renderMedia('A', currentIndex, videoARef)}
      {renderMedia('B', nextIndex, videoBRef)}
      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A12] via-transparent to-transparent opacity-60"></div>
    </div>
  );
}
