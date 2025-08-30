
import React from 'react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  onGalleryOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onThemeChange, onGalleryOpen }) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-800 bg-opacity-90' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    border: theme === 'dark' ? 'border-electric-blue border-opacity-30' : 'border-accent-light-blue border-opacity-30',
    accent: theme === 'dark' ? 'text-electric-blue' : 'text-accent-light-blue'
  };

  return (
    <header className={`${themeClasses.bg} ${themeClasses.border} border-b p-4 shadow-md w-full`}>
      <div className="flex items-center justify-between">
        <button
          onClick={onGalleryOpen}
          className={`${themeClasses.text} hover:opacity-70 flex items-center gap-2`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-sm">Galerie</span>
        </button>

        <h1 className={`text-xl font-bold ${themeClasses.text}`}>VisioGen</h1>

        <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
      </div>
    </header>
  );
};

export default Header;
