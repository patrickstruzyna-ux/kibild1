
import React from 'react';

interface MicrophoneButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  theme: 'light' | 'dark';
}

const MicrophoneIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM17 11a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"/>
    </svg>
);


const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({ isListening, onStart, onStop, theme }) => {
  const handleMouseDown = () => onStart();
  const handleMouseUp = () => onStop();
  const handleTouchStart = () => onStart();
  const handleTouchEnd = () => onStop();

  return (
    <button
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-300 focus:outline-none focus:ring-4 ${theme === 'dark' ? 'focus:ring-electric-blue focus:ring-opacity-50' : 'focus:ring-accent-light-blue focus:ring-opacity-50'} ${isListening ? (theme === 'dark' ? 'bg-neon-pink animate-pulse' : 'bg-accent-light-pink animate-pulse') : (theme === 'dark' ? 'bg-electric-blue hover:bg-blue-500' : 'bg-accent-light-blue hover:bg-blue-600')}`}
      title="Zum Sprechen gedrückt halten"
    >
      {isListening && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${theme === 'dark' ? 'bg-neon-pink' : 'bg-accent-light-pink'} opacity-75`}></span>}
      <MicrophoneIcon className="w-6 h-6 text-white"/>
    </button>
  );
};

export default MicrophoneButton;
