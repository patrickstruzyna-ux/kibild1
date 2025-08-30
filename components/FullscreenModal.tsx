import React, { useEffect } from 'react';
import type { GeneratedImage } from '../types';

interface FullscreenModalProps {
  image: GeneratedImage | null;
  isOpen: boolean;
  onClose: () => void;
}

const FullscreenModal: React.FC<FullscreenModalProps> = ({ image, isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !image) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200"
        aria-label="Vollbild schließen"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Image container */}
      <div className="relative max-w-full max-h-full flex items-center justify-center">
        <img
          src={image.url}
          alt={image.prompt}
          className="max-w-full max-h-full object-contain"
          onClick={onClose}
        />
      </div>

      {/* Image info overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-50 text-white p-4 rounded-lg">
        <p className="text-sm font-medium mb-1">Prompt:</p>
        <p className="text-xs text-gray-300">{image.prompt}</p>
        <p className="text-xs text-gray-400 mt-2">
          Erstellt am: {new Date(image.timestamp).toLocaleString('de-DE')}
        </p>
      </div>

      {/* Click overlay to close */}
      <div
        className="absolute inset-0 -z-10"
        onClick={onClose}
        aria-label="Klicken zum Schließen"
      />
    </div>
  );
};

export default FullscreenModal;
