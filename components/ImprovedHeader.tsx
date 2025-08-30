import React from 'react';
import { MdCollections, MdLightMode, MdModeNight } from 'react-icons/md';

interface ImprovedHeaderProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onGalleryOpen: () => void;
}

const ImprovedHeader: React.FC<ImprovedHeaderProps> = ({ theme, onThemeChange, onGalleryOpen }) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-800 bg-opacity-95' : 'bg-white bg-opacity-95',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    border: theme === 'dark' ? 'border-electric-blue border-opacity-30' : 'border-accent-light-blue border-opacity-30',
    accent: theme === 'dark' ? 'text-electric-blue' : 'text-accent-light-blue',
    buttonBg: theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
  };

  const toggleTheme = () => {
    onThemeChange(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className={`${themeClasses.bg} ${themeClasses.border} border-b backdrop-blur-sm sticky top-0 z-50`}>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={onGalleryOpen}
            className={`${themeClasses.buttonBg} ${themeClasses.text} hover:opacity-80 flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200`}
          >
            <MdCollections size={20} />
            <span className="text-sm font-medium">Galerie</span>
          </button>

          <div className="text-center">
            <h1 className={`text-xl font-bold ${themeClasses.text} tracking-wide`}>VisioGen</h1>
            <div className={`text-xs ${themeClasses.accent} font-medium`}>KI Bildgenerator</div>
          </div>

          <button
            onClick={toggleTheme}
            className={`${themeClasses.buttonBg} p-2 rounded-lg transition-all duration-200 hover:scale-105`}
            aria-label={`Zu ${theme === 'dark' ? 'hellem' : 'dunklem'} Modus wechseln`}
          >
            {theme === 'dark' ? (
              <MdLightMode size={20} className="text-bright-yellow" />
            ) : (
              <MdModeNight size={20} className="text-accent-light-blue" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default ImprovedHeader;