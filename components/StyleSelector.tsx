import React from 'react';

export interface Style {
  id: string;
  name: string;
  suffix: string;
}

export const STYLES: Style[] = [
  { id: 'none', name: 'Kein Stil', suffix: '' },
  { id: 'vintage-tattoo', name: 'Vintage-Tattoo', suffix: 'im Vintage-Tattoo-Stil' },
  { id: 'cyberpunk', name: 'Cyberpunk', suffix: 'im Cyberpunk-Stil' },
  { id: 'art-deco', name: 'Art-déco', suffix: 'im Art-déco-Stil' },
  { id: 'impressionist', name: 'Impressionistisch', suffix: 'im impressionistischen Stil' },
  { id: 'minimalist', name: 'Minimalistisch', suffix: 'im minimalistischen Stil' },
  { id: 'pop-art', name: 'Pop-Art', suffix: 'im Pop-Art-Stil' },
  { id: 'steampunk', name: 'Steampunk', suffix: 'im Steampunk-Stil' },
  { id: 'watercolor', name: 'Aquarell', suffix: 'im Aquarell-Stil' },
  { id: 'ukiyo-e', name: 'Ukiyo-e', suffix: 'im japanischen Ukiyo-e-Stil' },
  { id: 'surrealism', name: 'Surrealismus', suffix: 'im Surrealismus-Stil' },
  { id: 'baroque', name: 'Barock', suffix: 'im Barock-Stil' },
  { id: 'comic', name: 'Comic', suffix: 'im Comic-Stil' },
  { id: 'expressionist', name: 'Expressionistisch', suffix: 'im expressionistischen Stil' },
  { id: 'retro-futurism', name: 'Retro-Futurismus', suffix: 'im Retro-Futurismus-Stil' },
  { id: 'low-poly', name: 'Low-Poly', suffix: 'im Low-Poly-Stil' },
  { id: 'graffiti', name: 'Graffiti', suffix: 'im Graffiti-Stil' },
  { id: 'photorealism', name: 'Fotorealismus', suffix: 'im Fotorealismus-Stil' },
  { id: 'art-nouveau', name: 'Jugendstil', suffix: 'im Jugendstil' },
  { id: 'pixel-art', name: 'Pixel-Art', suffix: 'im Pixel-Art-Stil' },
  { id: 'noir', name: 'Noir', suffix: 'im Noir-Stil' }
];

interface StyleSelectorProps {
  selectedStyles: string[];
  onStyleChange: (styleIds: string[]) => void;
  theme: 'light' | 'dark';
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyles, onStyleChange, theme }) => {
  const themeClasses = {
    bg: theme === 'dark' ? 'bg-gray-700' : 'bg-white',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    label: theme === 'dark' ? 'text-gray-300' : 'text-gray-700',
    border: theme === 'dark' ? 'border-gray-600' : 'border-gray-300',
    checkbox: theme === 'dark' ? 'bg-gray-600 border-gray-500' : 'bg-gray-100 border-gray-300'
  };

  const handleStyleToggle = (styleId: string) => {
    if (styleId === 'none') {
      onStyleChange(['none']);
      return;
    }

    let newSelectedStyles = [...selectedStyles.filter(id => id !== 'none')];

    if (newSelectedStyles.includes(styleId)) {
      newSelectedStyles = newSelectedStyles.filter(id => id !== styleId);
    } else if (newSelectedStyles.length < 3) {
      newSelectedStyles.push(styleId);
    }

    if (newSelectedStyles.length === 0) {
      newSelectedStyles = ['none'];
    }

    onStyleChange(newSelectedStyles);
  };

  return (
    <div className="space-y-2">
      <label className={`block text-sm font-medium ${themeClasses.label}`}>
        Stile auswählen (max. 3):
      </label>
      <div className={`max-h-32 overflow-y-auto ${themeClasses.bg} ${themeClasses.border} border rounded-lg p-2`}>
        {STYLES.map((style) => (
          <label key={style.id} className="flex items-center space-x-2 py-1 cursor-pointer hover:bg-opacity-10 hover:bg-gray-500 rounded px-2">
            <input
              type="checkbox"
              checked={selectedStyles.includes(style.id)}
              onChange={() => handleStyleToggle(style.id)}
              disabled={!selectedStyles.includes(style.id) && selectedStyles.length >= 3 && style.id !== 'none'}
              className={`${themeClasses.checkbox} rounded`}
            />
            <span className={`text-sm ${themeClasses.text} ${!selectedStyles.includes(style.id) && selectedStyles.length >= 3 && style.id !== 'none' ? 'opacity-50' : ''}`}>
              {style.name}
            </span>
          </label>
        ))}
      </div>
      {selectedStyles.length > 1 && !selectedStyles.includes('none') && (
        <p className={`text-xs ${themeClasses.label}`}>
          Bilder werden nacheinander erstellt: {selectedStyles.length} Bilder
        </p>
      )}
    </div>
  );
};

export default StyleSelector;
