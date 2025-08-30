import React from 'react';

export interface Resolution {
  id: string;
  name: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
  category: 'standard' | 'social' | 'professional';
}

export const RESOLUTIONS: Resolution[] = [
  // Standard formats
  { id: 'square-512', name: '512×512', width: 512, height: 512, orientation: 'square', category: 'standard' },
  { id: 'square-1024', name: '1024×1024', width: 1024, height: 1024, orientation: 'square', category: 'standard' },
  { id: 'hd-720', name: '1280×720', width: 1280, height: 720, orientation: 'landscape', category: 'standard' },
  { id: 'fullhd-1080', name: '1920×1080', width: 1920, height: 1080, orientation: 'landscape', category: 'standard' },
  { id: 'portrait-hd', name: '720×1280', width: 720, height: 1280, orientation: 'portrait', category: 'standard' },
  { id: 'portrait-fullhd', name: '1080×1920', width: 1080, height: 1920, orientation: 'portrait', category: 'standard' },
  
  // Social media formats
  { id: 'instagram-post', name: '1080×1080', width: 1080, height: 1080, orientation: 'square', category: 'social' },
  { id: 'instagram-story', name: '1080×1920', width: 1080, height: 1920, orientation: 'portrait', category: 'social' },
  { id: 'facebook-cover', name: '1200×630', width: 1200, height: 630, orientation: 'landscape', category: 'social' },
  
  // Professional formats
  { id: 'widescreen', name: '1600×900', width: 1600, height: 900, orientation: 'landscape', category: 'professional' },
  { id: 'ultrawide', name: '1920×800', width: 1920, height: 800, orientation: 'landscape', category: 'professional' },
  { id: 'classic-4-3', name: '1024×768', width: 1024, height: 768, orientation: 'landscape', category: 'professional' },
  { id: 'classic-3-4', name: '768×1024', width: 768, height: 1024, orientation: 'portrait', category: 'professional' }
];

interface ImprovedResolutionSelectorProps {
  selectedResolution: string;
  onResolutionChange: (resolutionId: string) => void;
  theme: 'light' | 'dark';
}

const ImprovedResolutionSelector: React.FC<ImprovedResolutionSelectorProps> = ({ 
  selectedResolution, 
  onResolutionChange, 
  theme 
}) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-800' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    label: theme === 'dark' ? 'text-gray-300' : 'text-gray-700',
    border: theme === 'dark' ? 'border-gray-600' : 'border-gray-300',
    cardBg: theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50',
    cardHover: theme === 'dark' ? 'hover:bg-gray-600' : 'hover:bg-gray-100',
    selectedBg: theme === 'dark' ? 'bg-electric-blue' : 'bg-accent-light-blue',
    categoryBg: theme === 'dark' ? 'bg-gray-600' : 'bg-gray-200'
  };

  const getOrientationIcon = (orientation: string) => {
    switch (orientation) {
      case 'landscape':
        return '🖥️';
      case 'portrait':
        return '📱';
      case 'square':
        return '⬜';
      default:
        return '';
    }
  };

  const getOrientationDisplay = (width: number, height: number) => {
    const aspectRatio = width / height;
    if (aspectRatio === 1) return 'Quadrat';
    if (aspectRatio > 1) return 'Querformat';
    return 'Hochformat';
  };

  const getCategoryResolutions = (category: string) => {
    return RESOLUTIONS.filter(resolution => resolution.category === category);
  };

  const categories = [
    { id: 'standard', name: 'Standard', emoji: '📐' },
    { id: 'social', name: 'Social Media', emoji: '📱' },
    { id: 'professional', name: 'Professionell', emoji: '💼' }
  ];

  return (
    <div className="space-y-4">
      <label className={`block text-sm font-medium ${themeClasses.label}`}>
        Auflösung auswählen:
      </label>

      <div className="space-y-3">
        {categories.map((category) => {
          const categoryResolutions = getCategoryResolutions(category.id);
          return (
            <div key={category.id} className={`${themeClasses.cardBg} rounded-lg p-3`}>
              <h3 className={`text-sm font-medium ${themeClasses.text} mb-2 flex items-center gap-2`}>
                <span>{category.emoji}</span>
                {category.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {categoryResolutions.map((resolution) => {
                  const isSelected = selectedResolution === resolution.id;
                  
                  return (
                    <button
                      key={resolution.id}
                      onClick={() => onResolutionChange(resolution.id)}
                      className={`
                        relative p-3 rounded-lg text-left transition-all duration-200 border-2
                        ${isSelected 
                          ? `${themeClasses.selectedBg} text-white border-transparent shadow-lg` 
                          : `${themeClasses.cardBg} ${themeClasses.text} ${themeClasses.border} ${themeClasses.cardHover}`
                        }
                        cursor-pointer
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getOrientationIcon(resolution.orientation)}</span>
                          <div>
                            <div className="font-medium text-sm">{resolution.name}</div>
                            <div className={`text-xs ${isSelected ? 'text-blue-100' : themeClasses.label}`}>
                              {getOrientationDisplay(resolution.width, resolution.height)}
                            </div>
                          </div>
                        </div>
                        {isSelected && (
                          <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                            <span className="text-xs text-blue-600">✓</span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ImprovedResolutionSelector;