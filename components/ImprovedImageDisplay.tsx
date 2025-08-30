import React from 'react';
import { MdZoomOutMap, MdPhoto } from 'react-icons/md';
import type { GeneratedImage } from '../types';
import Spinner from './Spinner';

interface ImprovedImageDisplayProps {
  image: GeneratedImage | null;
  isLoading: boolean;
  currentGenerationIndex: number;
  totalGenerations: number;
  theme: 'light' | 'dark';
  onFullscreen: (image: GeneratedImage) => void;
}

const ImprovedImageDisplay: React.FC<ImprovedImageDisplayProps> = ({
  image,
  isLoading,
  currentGenerationIndex,
  totalGenerations,
  theme,
  onFullscreen
}) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200',
    text: theme === 'dark' ? 'text-gray-300' : 'text-gray-600',
    iconColor: theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
  };

  return (
    <div className={`relative w-full aspect-video ${themeClasses.bg} rounded-xl shadow-inner overflow-hidden flex items-center justify-center group`}>
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
          <Spinner />
          <div className="mt-4 text-center">
            <p className="text-white font-medium">
              {totalGenerations > 1
                ? `Bild ${currentGenerationIndex}/${totalGenerations} wird generiert...`
                : 'Bild wird generiert...'
              }
            </p>
            {totalGenerations > 1 && (
              <div className="mt-2 w-48 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-electric-blue h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentGenerationIndex / totalGenerations) * 100}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      )}
      
      {image ? (
        <div className="relative w-full h-full">
          <img 
            src={image.url} 
            alt={image.prompt} 
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" 
          />
          
          {/* Overlay with controls */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            <button
              onClick={() => onFullscreen(image)}
              className="opacity-0 group-hover:opacity-100 bg-black bg-opacity-70 text-white p-3 rounded-full hover:bg-opacity-90 transition-all duration-200 transform scale-90 group-hover:scale-100"
              aria-label="Vollbild anzeigen"
            >
              <MdZoomOutMap size={24} />
            </button>
          </div>
          
          {/* Image info overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <p className="text-white text-sm font-medium truncate">{image.prompt}</p>
            <p className="text-gray-300 text-xs mt-1">
              {new Date(image.timestamp).toLocaleString('de-DE')}
            </p>
          </div>
        </div>
      ) : (
        !isLoading && (
          <div className={`text-center ${themeClasses.text} p-8`}>
            <MdPhoto size={48} className={`mx-auto ${themeClasses.iconColor} mb-4`} />
            <h3 className="text-lg font-medium mb-2">Dein generiertes Bild erscheint hier</h3>
            <p className="text-sm opacity-75">
              Beschreibe dein gewünschtes Bild und klicke auf "Bild generieren"
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default ImprovedImageDisplay;