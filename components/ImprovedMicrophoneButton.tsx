import React from 'react';
import { MdKeyboardVoice } from 'react-icons/md';

interface ImprovedMicrophoneButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  theme: 'light' | 'dark';
}

const ImprovedMicrophoneButton: React.FC<ImprovedMicrophoneButtonProps> = ({ 
  isListening, 
  onStart, 
  onStop, 
  theme 
}) => {
  const handleMouseDown = () => onStart();
  const handleMouseUp = () => onStop();
  const handleTouchStart = () => onStart();
  const handleTouchEnd = () => onStop();

  const themeClasses = {
    base: theme === 'dark' ? 'bg-electric-blue hover:bg-blue-500' : 'bg-accent-light-blue hover:bg-blue-600',
    listening: theme === 'dark' ? 'bg-neon-pink' : 'bg-accent-light-pink',
    ring: theme === 'dark' ? 'ring-electric-blue' : 'ring-accent-light-blue',
    pulse: theme === 'dark' ? 'bg-neon-pink' : 'bg-accent-light-pink'
  };

  return (
    <div className="relative">
      <button
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`
          relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 
          focus:outline-none focus:ring-4 ${themeClasses.ring} focus:ring-opacity-50 shadow-lg
          ${isListening ? `${themeClasses.listening} animate-pulse scale-110` : `${themeClasses.base} hover:scale-105`}
        `}
        title="Zum Sprechen gedrückt halten"
      >
        {isListening && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${themeClasses.pulse} opacity-75`}></span>
        )}
        <MdKeyboardVoice size={24} className="text-white relative z-10" />
      </button>
      
      {isListening && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <div className={`px-2 py-1 rounded text-xs font-medium ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-800'}`}>
            Hört zu...
          </div>
        </div>
      )}
    </div>
  );
};

export default ImprovedMicrophoneButton;