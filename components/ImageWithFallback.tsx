'use client';

import React, { useState } from 'react';
import { Heart, Camera, MapPin, Sparkles, Image as ImageIcon } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: 'heart' | 'camera' | 'map-pin' | 'sparkles' | 'image';
  aspectRatio?: string;
}

const iconMap = {
  heart: Heart,
  camera: Camera,
  'map-pin': MapPin,
  sparkles: Sparkles,
  image: ImageIcon,
};

const gradientClasses = [
  'bg-gradient-to-br from-rose-100 to-amber-100',
  'bg-gradient-to-br from-amber-100 to-rose-100',
  'bg-gradient-to-tr from-rose-100 to-amber-50',
  'bg-gradient-to-tr from-amber-50 to-rose-100',
];

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackIcon = 'heart',
  aspectRatio = 'aspect-[4/3]',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Pick a consistent gradient based on the src
  const gradientIndex = src.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % gradientClasses.length;
  const gradientClass = gradientClasses[gradientIndex];
  const FallbackIcon = iconMap[fallbackIcon];

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      {!hasError && (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
        />
      )}
      
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-4 text-center ${gradientClass} ${
          hasError ? 'opacity-100' : 'opacity-0'
        } transition-opacity duration-300 -z-10`}
        aria-hidden="true"
      >
        <FallbackIcon className="w-10 h-10 text-rose-400 mb-2 animate-pulse" />
        <span className="text-xs font-serif italic text-stone-600">{alt}</span>
      </div>

      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-rose-50 -z-10">
          <div className="w-6 h-6 border-2 border-rose-300 border-t-rose-600 rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}