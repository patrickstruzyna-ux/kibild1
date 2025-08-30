import React, { useEffect, useState } from 'react';
import logoImage from '../visiogen.png';

interface WelcomeScreenProps {
  onEnter: () => void;
  theme: 'light' | 'dark';
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter, theme }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContinueButton, setShowContinueButton] = useState(false);

  useEffect(() => {
    // Fade in animation
    setTimeout(() => setIsVisible(true), 100);
    // Show continue button after logo animation
    setTimeout(() => setShowContinueButton(true), 2000);
  }, []);

  const themeClasses = {
    bg: theme === 'dark' ? 'bg-logo-bg' : 'bg-primary-light',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    textSecondary: theme === 'dark' ? 'text-gray-300' : 'text-gray-600',
    accent: theme === 'dark' ? 'text-electric-blue' : 'text-accent-light-blue',
    button: theme === 'dark' ? 'bg-electric-blue hover:bg-blue-500' : 'bg-accent-light-blue hover:bg-blue-600'
  };

  return (
    <div className={`fixed inset-0 ${themeClasses.bg} flex flex-col items-center justify-center transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Logo Container */}
      <div className={`flex flex-col items-center space-y-8 transition-all duration-1000 ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        {/* Main Logo */}
        <div className="relative">
          <img 
            src={logoImage} 
            alt="VisioGen" 
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-pulse-slow"
          />
          {/* Glow Effect */}
          <div className="absolute inset-0 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-radial from-electric-blue/10 via-neon-pink/5 to-transparent rounded-full animate-pulse"></div>
        </div>

        {/* App Title */}
        <div className="text-center space-y-2">
          <h1 className={`text-4xl md:text-5xl font-bold ${themeClasses.text} tracking-wide`}>
            VisioGen
          </h1>
          <p className={`text-lg md:text-xl ${themeClasses.textSecondary} font-light`}>
            KI-gestützte Bildgenerierung
          </p>
        </div>

        {/* Feature Highlights */}
        <div className={`flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 ${themeClasses.textSecondary} text-sm text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-electric-blue" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
            </svg>
            <span>Spracheingabe</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-neon-pink" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <span>KI-Kunstwerke</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-vibrant-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span>Verschiedene Stile</span>
          </div>
        </div>

        {/* Continue Button */}
        {showContinueButton && (
          <div className={`transition-all duration-1000 ${showContinueButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button
              onClick={onEnter}
              className={`${themeClasses.button} text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
            >
              App starten
              <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        )}

        {/* Loading indicator if button not shown yet */}
        {!showContinueButton && (
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-electric-blue rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-neon-pink rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-vibrant-green rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        )}
      </div>

    </div>
  );
};

export default WelcomeScreen;