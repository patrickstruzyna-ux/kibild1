
import React from 'react';
import type { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface ImageGalleryProps {
  images: GeneratedImage[];
  onImageSelect: (image: GeneratedImage) => void;
  onImageFullscreen?: (image: GeneratedImage) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onImageSelect, onImageFullscreen }) => {
  if (images.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Die Galerie ist leer.</p>
        <p className="text-gray-400">Erstelle dein erstes Bild, um zu beginnen!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onSelect={onImageSelect} onFullscreen={onImageFullscreen} />
      ))}
    </div>
  );
};

export default ImageGallery;
