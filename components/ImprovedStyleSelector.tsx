import React from 'react';

export interface Style {
  id: string;
  name: string;
  suffix: string;
  category: 'artistic' | 'modern' | 'classic' | 'digital';
}

export const STYLES: Style[] = [
  { id: 'none', name: 'Kein Stil', suffix: '', category: 'classic' },
  { id: 'vintage-tattoo', name: 'Vintage-Tattoo', suffix: 'im Vintage-Tattoo-Stil', category: 'artistic' },
  { id: 'cyberpunk', name: 'Cyberpunk', suffix: 'im Cyberpunk-Stil', category: 'modern' },
  { id: 'art-deco', name: 'Art-déco', suffix: 'im Art-déco-Stil', category: 'classic' },
  { id: 'impressionist', name: 'Impressionistisch', suffix: 'im impressionistischen Stil', category: 'artistic' },
  { id: 'minimalist', name: 'Minimalistisch', suffix: 'im minimalistischen Stil', category: 'modern' },
  { id: 'pop-art', name: 'Pop-Art', suffix: 'im Pop-Art-Stil', category: 'artistic' },
  { id: 'steampunk', name: 'Steampunk', suffix: 'im Steampunk-Stil', category: 'modern' },
  { id: 'watercolor', name: 'Aquarell', suffix: 'im Aquarell-Stil', category: 'artistic' },
  { id: 'ukiyo-e', name: 'Ukiyo-e', suffix: 'im japanischen Ukiyo-e-Stil', category: 'artistic' },
  { id: 'surrealism', name: 'Surrealismus', suffix: 'im Surrealismus-Stil', category: 'artistic' },
  { id: 'baroque', name: 'Barock', suffix: 'im Barock-Stil', category: 'classic' },
  { id: 'comic', name: 'Comic', suffix: 'im Comic-Stil', category: 'digital' },
  { id: 'expressionist', name: 'Expressionistisch', suffix: 'im expressionistischen Stil', category: 'artistic' },
  { id: 'retro-futurism', name: 'Retro-Futurismus', suffix: 'im Retro-Futurismus-Stil', category: 'modern' },
  { id: 'low-poly', name: 'Low-Poly', suffix: 'im Low-Poly-Stil', category: 'digital' },
  { id: 'graffiti', name: 'Graffiti', suffix: 'im Graffiti-Stil', category: 'modern' },
  { id: 'photorealism', name: 'Fotorealismus', suffix: 'im Fotorealismus-Stil', category: 'classic' },
  { id: 'art-nouveau', name: 'Jugendstil', suffix: 'im Jugendstil', category: 'classic' },
  { id: 'pixel-art', name: 'Pixel-Art', suffix: 'im Pixel-Art-Stil', category: 'digital' },
  { id: 'noir', name: 'Noir', suffix: 'im Noir-Stil', category: 'classic' }
];

interface ImprovedStyleSelectorProps {
  selectedStyles: string[];
  onStyleChange: (styleIds: string[]) => void;
  theme: 'light' | 'dark';
}

const ImprovedStyleSelector: React.FC<ImprovedStyleSelectorProps> = ({ 
  selectedStyles, 
  onStyleChange, 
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

  const getCategoryStyles = (category: string) => {
    return STYLES.filter(style => style.category === category);
  };

  const categories = [
    { id: 'classic', name: 'Klassisch', emoji: '🎨' },
    { id: 'artistic', name: 'Künstlerisch', emoji: '🖼️' },
    { id: 'modern', name: 'Modern', emoji: '🚀' },
    { id: 'digital', name: 'Digital', emoji: '💻' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className={`text-sm font-medium ${themeClasses.label}`}>
          Stile auswählen (max. 3):
        </label>
        <div className="flex items-center gap-2">
          <span className={`text-xs ${themeClasses.label}`}>
            {selectedStyles.filter(id => id !== 'none').length}/3
          </span>
          {selectedStyles.length > 1 && !selectedStyles.includes('none') && (
            <span className={`text-xs px-2 py-1 rounded-full ${themeClasses.categoryBg} ${themeClasses.text}`}>
              {selectedStyles.length} Bilder
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {categories.map((category) => {
          const categoryStyles = getCategoryStyles(category.id);
          return (
            <div key={category.id} className={`${themeClasses.cardBg} rounded-lg p-3`}>
              <h3 className={`text-sm font-medium ${themeClasses.text} mb-2 flex items-center gap-2`}>
                <span>{category.emoji}</span>
                {category.name}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categoryStyles.map((style) => {
                  const isSelected = selectedStyles.includes(style.id);
                  const isDisabled = !isSelected && selectedStyles.length >= 3 && style.id !== 'none';
                  
                  return (
                    <button
                      key={style.id}
                      onClick={() => handleStyleToggle(style.id)}
                      disabled={isDisabled}
                      className={`
                        relative p-2 rounded-lg text-xs font-medium transition-all duration-200 border-2
                        ${isSelected 
                          ? `${themeClasses.selectedBg} text-white border-transparent shadow-lg` 
                          : `${themeClasses.cardBg} ${themeClasses.text} ${themeClasses.border} ${themeClasses.cardHover}`
                        }
                        ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      {style.name}
                      {isSelected && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                          <span className="text-xs text-blue-600">✓</span>
                        </div>
                      )}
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

export default ImprovedStyleSelector;