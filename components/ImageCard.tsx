
import React from 'react';
import type { GeneratedImage } from '../types';

interface ImageCardProps {
  image: GeneratedImage;
  onSelect: (image: GeneratedImage) => void;
  onFullscreen?: (image: GeneratedImage) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onSelect, onFullscreen }) => {
  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFullscreen?.(image);
  };

  return (
    <div
      className="group relative aspect-square overflow-hidden rounded-lg shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300"
      onClick={() => onSelect(image)}
    >
      <img src={image.url} alt={image.prompt} className="w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-2">
        <p className="text-white text-center text-sm mb-2">{image.prompt}</p>
        {onFullscreen && (
          <button
            onClick={handleFullscreen}
            className="bg-white bg-opacity-20 text-white p-1 rounded-full hover:bg-opacity-30 transition-all duration-200"
            aria-label="Vollbild anzeigen"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default ImageCard;
