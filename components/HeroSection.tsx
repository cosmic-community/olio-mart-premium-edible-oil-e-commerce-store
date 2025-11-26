'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FeaturedBanner } from '@/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  banners: FeaturedBanner[];
}

export default function HeroSection({ banners }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!banners || banners.length === 0) {
    return null;
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const currentBanner = banners[currentSlide];

  if (!currentBanner) {
    return null;
  }

  return (
    <div className="relative h-[500px] bg-gray-900 overflow-hidden">
      {currentBanner.metadata?.banner_image && (
        <img
          src={`${currentBanner.metadata.banner_image.imgix_url}?w=1920&h=500&fit=crop&auto=format,compress`}
          alt={currentBanner.metadata?.banner_title || ''}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
      )}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {currentBanner.metadata?.banner_title || ''}
          </h1>
          {currentBanner.metadata?.banner_subtitle && (
            <p className="text-xl md:text-2xl mb-8">
              {currentBanner.metadata.banner_subtitle}
            </p>
          )}
          {currentBanner.metadata?.cta_text && currentBanner.metadata?.cta_link && (
            <Link href={currentBanner.metadata.cta_link} className="btn-secondary inline-block">
              {currentBanner.metadata.cta_text}
            </Link>
          )}
        </div>
      </div>

      {banners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}