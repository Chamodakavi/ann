"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Heart,
  Camera,
  MapPin,
  Sparkles,
  Image as ImageIcon,
} from "lucide-react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: "heart" | "camera" | "map-pin" | "sparkles" | "image";
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
}

const iconMap = {
  heart: Heart,
  camera: Camera,
  "map-pin": MapPin,
  sparkles: Sparkles,
  image: ImageIcon,
};

const gradientClasses = [
  "bg-gradient-to-br from-rose-100 to-amber-100",
  "bg-gradient-to-br from-amber-100 to-rose-100",
  "bg-gradient-to-tr from-rose-100 to-amber-50",
  "bg-gradient-to-tr from-amber-50 to-rose-100",
];

export default function ImageWithFallback({
  src,
  alt,
  className = "",
  fallbackIcon = "heart",
  aspectRatio = "aspect-[4/3]",
  priority = false,
  sizes = "(max-width: 640px) 85vw, 320px",
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const gradientIndex =
    (src || "").split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    gradientClasses.length;
  const gradientClass = gradientClasses[gradientIndex];
  const FallbackIcon = iconMap[fallbackIcon];

  useEffect(() => {
    setHasError(!src);
    setIsLoading(Boolean(src));
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      {!hasError && src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={75}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          className={`object-cover transition-all duration-500 ${
            isLoading ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
        />
      )}

      {/* Loading Spinner */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-rose-50/90">
          <div className="w-6 h-6 border-2 border-rose-300 border-t-rose-600 rounded-full animate-spin" />
        </div>
      )}

      {/* Error / Missing Image Fallback */}
      {hasError && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center ${gradientClass}`}
          aria-hidden="true"
        >
          <FallbackIcon className="w-9 h-9 text-rose-400 mb-2" />
          <span className="text-xs font-serif italic text-stone-600">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
