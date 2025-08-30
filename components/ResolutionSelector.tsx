import React from 'react';

export interface Resolution {
  id: string;
  name: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
}

export const RESOLUTIONS: Resolution[] = [
  // Square formats
  { id: 'square-512', name: '512×512 (Quadrat)', width: 512, height: 512, orientation: 'square' },
  { id: 'square-1024', name: '1024×1024 (Quadrat)', width: 1024, height: 1024, orientation: 'square' },
  
  // Landscape formats
  { id: 'hd-720', name: '1280×720 (HD)', width: 1280, height: 720, orientation: 'landscape' },
  { id: 'fullhd-1080', name: '1920×1080 (Full HD)', width: 1920, height: 1080, orientation: 'landscape' },
  { id: 'widescreen', name: '1600×900 (16:9)', width: 1600, height: 900, orientation: 'landscape' },
  { id: 'ultrawide', name: '1920×800 (21:9)', width: 1920, height: 800, orientation: 'landscape' },
  
  // Portrait formats
  { id: 'portrait-hd', name: '720×1280 (HD Portrait)', width: 720, height: 1280, orientation: 'portrait' },
  { id: 'portrait-fullhd', name: '1080×1920 (Full HD Portrait)', width: 1080, height: 1920, orientation: 'portrait' },
  { id: 'portrait-standard', name: '900×1600 (9:16)', width: 900, height: 1600, orientation: 'portrait' },
  
  // Social media formats
  { id: 'instagram-post', name: '1080×1080 (Instagram Post)', width: 1080, height: 1080, orientation: 'square' },
  { id: 'instagram-story', name: '1080×1920 (Instagram Story)', width: 1080, height: 1920, orientation: 'portrait' },
  { id: 'facebook-cover', name: '1200×630 (Facebook Cover)', width: 1200, height: 630, orientation: 'landscape' },
  
  // Classic formats
  { id: 'classic-4-3', name: '1024×768 (4:3)', width: 1024, height: 768, orientation: 'landscape' },
  { id: 'classic-3-4', name: '768×1024 (3:4)', width: 768, height: 1024, orientation: 'portrait' }
];

interface ResolutionSelectorProps {
  selectedResolution: string;
  onResolutionChange: (resolutionId: string) => void;
  theme: 'light' | 'dark';
}

const ResolutionSelector: React.FC<ResolutionSelectorProps> = ({ selectedResolution, onResolutionChange, theme }) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-700' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    label: theme === 'dark' ? 'text-gray-300' : 'text-gray-700',
    border: theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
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

  return (
    <div className="space-y-2">
      <label className={`block text-sm font-medium ${themeClasses.label}`}>
        Auflösung auswählen:
      </label>
      <select
        value={selectedResolution}
        onChange={(e) => onResolutionChange(e.target.value)}
        className={`w-full px-3 py-2 ${themeClasses.bg} ${themeClasses.text} ${themeClasses.border} border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
      >
        {RESOLUTIONS.map((resolution) => (
          <option key={resolution.id} value={resolution.id}>
            {getOrientationIcon(resolution.orientation)} {resolution.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ResolutionSelector;
