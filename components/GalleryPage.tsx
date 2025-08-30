import React, { useState, useEffect, useRef } from 'react';
import type { GeneratedImage } from '../types';
import FullscreenModal from './FullscreenModal';

interface GalleryPageProps {
  images: GeneratedImage[];
  isOpen: boolean;
  onClose: () => void;
  onImageSelect: (image: GeneratedImage) => void;
  onShare: (image: GeneratedImage, shareType: 'image' | 'url') => void;
  theme: 'light' | 'dark';
}

const GalleryPage: React.FC<GalleryPageProps> = ({ 
  images, 
  isOpen, 
  onClose, 
  onImageSelect, 
  onShare,
  theme 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState<GeneratedImage | null>(null);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState<string | null>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100',
    cardBg: theme === 'dark' ? 'bg-gray-800' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    textSecondary: theme === 'dark' ? 'text-gray-300' : 'text-gray-600',
    border: theme === 'dark' ? 'border-gray-700' : 'border-gray-300',
    button: theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600',
    shareButton: theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleOpenFullscreen = (image: GeneratedImage) => {
    setFullscreenImage(image);
    setIsFullscreenOpen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreenOpen(false);
    setFullscreenImage(null);
  };

  const handleShareClick = (imageId: string) => {
    setShowShareMenu(showShareMenu === imageId ? null : imageId);
  };

  const handleShare = (image: GeneratedImage, shareType: 'image' | 'url') => {
    onShare(image, shareType);
    setShowShareMenu(null);
  };

  if (!isOpen) return null;

  if (images.length === 0) {
    return (
      <div className={`fixed inset-0 z-50 ${themeClasses.bg} flex items-center justify-center`}>
        <div className="text-center">
          <p className={`${themeClasses.text} text-xl mb-4`}>Die Galerie ist leer</p>
          <button
            onClick={onClose}
            className={`px-6 py-2 ${themeClasses.button} text-white rounded-lg`}
          >
            Zurück
          </button>
        </div>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div className={`fixed inset-0 z-50 ${themeClasses.bg}`}>
      {/* Header */}
      <div className={`${themeClasses.cardBg} ${themeClasses.border} border-b p-4 flex items-center justify-between`}>
        <button
          onClick={onClose}
          className={`${themeClasses.text} hover:opacity-70`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className={`${themeClasses.text} text-lg font-semibold`}>
          Galerie ({currentIndex + 1}/{images.length})
        </h1>
        <div className="w-6 h-6" />
      </div>

      {/* Main Image */}
      <div 
        className="flex-1 flex items-center justify-center p-4"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative max-w-full max-h-full">
          <img
            src={currentImage.url}
            alt={currentImage.prompt}
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
          
          {/* Navigation Arrows */}
          {currentIndex > 0 && (
            <button
              onClick={handlePrevious}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          
          {currentIndex < images.length - 1 && (
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className={`${themeClasses.cardBg} ${themeClasses.border} border-t p-4`}>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => handleOpenFullscreen(currentImage)}
            className={`px-4 py-2 ${themeClasses.button} text-white rounded-lg flex items-center gap-2`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            Vollbild
          </button>

          <div className="relative">
            <button
              onClick={() => handleShareClick(currentImage.id)}
              className={`px-4 py-2 ${themeClasses.shareButton} ${themeClasses.text} rounded-lg flex items-center gap-2`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              Teilen
            </button>

            {showShareMenu === currentImage.id && (
              <div className={`absolute bottom-full right-0 mb-2 ${themeClasses.cardBg} ${themeClasses.border} border rounded-lg shadow-lg p-2 min-w-48`}>
                <button
                  onClick={() => handleShare(currentImage, 'image')}
                  className={`w-full text-left px-3 py-2 ${themeClasses.text} hover:bg-opacity-10 hover:bg-gray-500 rounded`}
                >
                  📱 Bild vom Handy teilen
                </button>
                <button
                  onClick={() => handleShare(currentImage, 'url')}
                  className={`w-full text-left px-3 py-2 ${themeClasses.text} hover:bg-opacity-10 hover:bg-gray-500 rounded`}
                >
                  🔗 URL teilen
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => onImageSelect(currentImage)}
            className={`px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg`}
          >
            Als Hauptbild
          </button>
        </div>

        <p className={`${themeClasses.textSecondary} text-sm`}>
          {currentImage.prompt}
        </p>
        <p className={`${themeClasses.textSecondary} text-xs mt-1`}>
          Erstellt am: {new Date(currentImage.timestamp).toLocaleString('de-DE')}
        </p>
      </div>

      {/* Fullscreen Modal */}
      <FullscreenModal 
        image={fullscreenImage} 
        isOpen={isFullscreenOpen} 
        onClose={handleCloseFullscreen} 
      />
    </div>
  );
};

export default GalleryPage;
