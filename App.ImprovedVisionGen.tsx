import React, { useState, useEffect, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
import type { GeneratedImage } from './types';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import ImprovedHeader from './components/ImprovedHeader';
import ImprovedMicrophoneButton from './components/ImprovedMicrophoneButton';
import ImprovedImageDisplay from './components/ImprovedImageDisplay';
import ImprovedStyleSelector, { STYLES } from './components/ImprovedStyleSelector';
import ImprovedResolutionSelector, { RESOLUTIONS } from './components/ImprovedResolutionSelector';
import ImageGallery from './components/ImageGallery';
import Spinner from './components/Spinner';
import FullscreenModal from './components/FullscreenModal';
import GalleryPage from './components/GalleryPage';
import WelcomeScreen from './components/WelcomeScreen';

const ImprovedVisionGenApp: React.FC = () => {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isNative, setIsNative] = useState(false);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['none']);
  const [selectedResolution, setSelectedResolution] = useState('fullhd-1080');
  const [fullscreenImage, setFullscreenImage] = useState<GeneratedImage | null>(null);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentGenerationIndex, setCurrentGenerationIndex] = useState(0);
  const [totalGenerations, setTotalGenerations] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    setIsNative(Capacitor.isNativePlatform());

    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Load images from localStorage on initial render
  useEffect(() => {
    try {
      const storedImages = localStorage.getItem('generatedImages');
      if (storedImages) {
        setImages(JSON.parse(storedImages));
      }
    } catch (e) {
      console.error("Failed to parse images from localStorage", e);
      setImages([]);
    }
  }, []);

  // Save images to localStorage whenever they change
  useEffect(() => {
    try {
        localStorage.setItem('generatedImages', JSON.stringify(images));
    } catch (e) {
        console.error("Failed to save images to localStorage", e);
    }
  }, [images]);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleTranscript = useCallback((transcript: string) => {
    setPrompt(transcript);
  }, []);

  const { isListening, startListening, stopListening, hasSupport } = useSpeechRecognition(handleTranscript);
  
  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      setError('Bitte gib einen Prompt ein.');
      return;
    }

    setIsLoading(true);
    setError(null);

    // Get selected resolution
    const selectedResolutionObj = RESOLUTIONS.find(res => res.id === selectedResolution);
    const width = selectedResolutionObj?.width || 1920;
    const height = selectedResolutionObj?.height || 1080;

    // Filter out 'none' and get actual styles
    const activeStyles = selectedStyles.filter(styleId => styleId !== 'none');
    const stylesToGenerate = activeStyles.length > 0 ? activeStyles : ['none'];

    setTotalGenerations(stylesToGenerate.length);
    setCurrentGenerationIndex(0);

    for (let i = 0; i < stylesToGenerate.length; i++) {
      setCurrentGenerationIndex(i + 1);

      const styleId = stylesToGenerate[i];
      const selectedStyleObj = STYLES.find(style => style.id === styleId);
      const stylePrompt = selectedStyleObj?.suffix ? `${prompt} ${selectedStyleObj.suffix}` : prompt;

      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(stylePrompt)}?width=${width}&height=${height}&nologo=true`;

      try {
        await new Promise<void>((resolve, reject) => {
          const img = new Image();
          img.src = imageUrl;

          img.onload = () => {
            const newImage: GeneratedImage = {
              id: `${Date.now()}-${i}`,
              prompt: stylePrompt,
              url: imageUrl,
              timestamp: Date.now(),
            };
            setImages(prevImages => [newImage, ...prevImages]);
            resolve();
          };

          img.onerror = () => {
            reject(new Error(`Bild ${i + 1} konnte nicht generiert werden.`));
          };
        });

        // Small delay between generations
        if (i < stylesToGenerate.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      } catch (error) {
        console.error('Error generating image:', error);
        setError(`Fehler bei Bild ${i + 1}: ${error instanceof Error ? error.message : 'Unbekannter Fehler'}`);
      }
    }

    setIsLoading(false);
    setCurrentGenerationIndex(0);
    setTotalGenerations(0);
    setPrompt(''); // Clear prompt on success
  };

  const handleSetMainImage = (image: GeneratedImage) => {
    // Move selected image to the top of the list
    setImages(prevImages => {
        const otherImages = prevImages.filter(i => i.id !== image.id);
        return [image, ...otherImages];
    });
    window.scrollTo(0, 0); // Scroll to top to see the selected image
  };

  const handleOpenFullscreen = (image: GeneratedImage) => {
    setFullscreenImage(image);
    setIsFullscreenOpen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreenOpen(false);
    setFullscreenImage(null);
  };

  const handleShare = async (image: GeneratedImage, shareType: 'image' | 'url') => {
    try {
      if (shareType === 'url') {
        // Share URL
        await Share.share({
          title: 'VisioGen',
          text: `Schau dir dieses KI-generierte Bild an: "${image.prompt}"`,
          url: image.url,
        });
      } else {
        // Share image file (for native platforms)
        if (Capacitor.isNativePlatform()) {
          // Download image and save to filesystem
          const response = await fetch(image.url);
          const blob = await response.blob();
          const base64Data = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64 = reader.result as string;
              resolve(base64.split(',')[1]);
            };
            reader.readAsDataURL(blob);
          });

          const fileName = `visiogen-${Date.now()}.jpg`;
          const savedFile = await Filesystem.writeFile({
            path: fileName,
            data: base64Data,
            directory: Directory.Cache,
          });

          await Share.share({
            title: 'VisioGen',
            text: `KI-generiertes Bild: "${image.prompt}"`,
            files: [savedFile.uri],
          });
        } else {
          // Fallback for web: share URL
          await Share.share({
            title: 'VisioGen',
            text: `Schau dir dieses KI-generierte Bild an: "${image.prompt}"`,
            url: image.url,
          });
        }
      }
    } catch (error) {
      console.error('Error sharing:', error);
      setError('Fehler beim Teilen des Bildes.');
    }
  };

  const displayedImage = images.length > 0 ? images[0] : null;

  const themeClasses = {
    bg: theme === 'dark' ? 'bg-primary-dark' : 'bg-primary-light',
    cardBg: theme === 'dark' ? 'bg-gray-800 bg-opacity-90' : 'bg-card-light',
    text: theme === 'dark' ? 'text-white' : 'text-gray-900',
    textSecondary: theme === 'dark' ? 'text-gray-300' : 'text-gray-600',
    border: theme === 'dark' ? 'border-gray-700' : 'border-gray-300',
    input: theme === 'dark' ? 'bg-gray-700 text-white border-electric-blue border-opacity-50 focus:border-electric-blue' : 'bg-white text-gray-900 border-accent-light-blue border-opacity-50 focus:border-accent-light-blue',
    accent: theme === 'dark' ? 'text-electric-blue' : 'text-accent-light-blue',
    accentBg: theme === 'dark' ? 'bg-electric-blue hover:bg-blue-500' : 'bg-accent-light-blue hover:bg-blue-600',
    buttonPrimary: theme === 'dark' ? 'bg-vibrant-green hover:bg-green-500 text-black' : 'bg-accent-light-green hover:bg-green-600 text-white'
  };

  // Show welcome screen first
  if (showWelcome) {
    return <WelcomeScreen onEnter={() => setShowWelcome(false)} theme={theme} />;
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg} transition-colors duration-300`}>
      {/* Header */}
      <ImprovedHeader 
        theme={theme} 
        onThemeChange={setTheme} 
        onGalleryOpen={() => setIsGalleryOpen(true)} 
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Image Display */}
        <div className={`${themeClasses.cardBg} rounded-2xl shadow-2xl p-6`}>
          <ImprovedImageDisplay
            image={displayedImage}
            isLoading={isLoading}
            currentGenerationIndex={currentGenerationIndex}
            totalGenerations={totalGenerations}
            theme={theme}
            onFullscreen={handleOpenFullscreen}
          />
        </div>

        {/* Controls Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className={`lg:col-span-1 ${themeClasses.cardBg} rounded-2xl shadow-xl p-6 space-y-4`}>
            <h2 className={`text-lg font-bold ${themeClasses.text} mb-4`}>Beschreibung</h2>
            
            {/* Input with Microphone */}
            <div className="flex items-start gap-3">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Beschreibe dein Bild..."
                rows={4}
                className={`flex-1 px-4 py-3 ${themeClasses.input} border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                disabled={isLoading}
              />
              {hasSupport && (
                <ImprovedMicrophoneButton 
                  isListening={isListening} 
                  onStart={startListening} 
                  onStop={stopListening} 
                  theme={theme} 
                />
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateImage}
              disabled={isLoading || !prompt.trim()}
              className={`w-full ${themeClasses.buttonPrimary} font-bold py-4 px-6 rounded-xl disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none`}
            >
              {isLoading ? (
                <>
                  <Spinner />
                  <span>Generiert...</span>
                </>
              ) : (
                'Bild generieren'
              )}
            </button>

            {error && (
              <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {!hasSupport && (
              <p className={`${themeClasses.textSecondary} text-center text-sm`}>
                Spracherkennung wird von diesem Browser nicht unterstützt.
              </p>
            )}

            {isNative && (
              <p className={`text-xs text-center ${themeClasses.textSecondary}`}>
                App läuft im nativen Modus.
              </p>
            )}
          </div>

          {/* Style Selector */}
          <div className={`${themeClasses.cardBg} rounded-2xl shadow-xl p-6`}>
            <h2 className={`text-lg font-bold ${themeClasses.text} mb-4`}>Stil auswählen</h2>
            <ImprovedStyleSelector 
              selectedStyles={selectedStyles} 
              onStyleChange={setSelectedStyles} 
              theme={theme} 
            />
          </div>

          {/* Resolution Selector */}
          <div className={`${themeClasses.cardBg} rounded-2xl shadow-xl p-6`}>
            <h2 className={`text-lg font-bold ${themeClasses.text} mb-4`}>Auflösung</h2>
            <ImprovedResolutionSelector 
              selectedResolution={selectedResolution} 
              onResolutionChange={setSelectedResolution} 
              theme={theme} 
            />
          </div>
        </div>

        {/* Gallery Preview */}
        {images.length > 0 && (
          <div className={`${themeClasses.cardBg} rounded-2xl shadow-xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-bold ${themeClasses.text}`}>Deine Galerie</h2>
              <button
                onClick={() => setIsGalleryOpen(true)}
                className={`px-4 py-2 ${themeClasses.accentBg} text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200`}
              >
                Alle anzeigen ({images.length})
              </button>
            </div>
            <ImageGallery 
              images={images.slice(0, 8)} 
              onImageSelect={handleSetMainImage} 
              onImageFullscreen={handleOpenFullscreen}
            />
          </div>
        )}
      </div>

      {/* Gallery Page */}
      <GalleryPage
        images={images}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onImageSelect={handleSetMainImage}
        onShare={handleShare}
        theme={theme}
      />

      {/* Fullscreen Modal */}
      <FullscreenModal
        image={fullscreenImage}
        isOpen={isFullscreenOpen}
        onClose={handleCloseFullscreen}
      />
    </div>
  );
};

export default ImprovedVisionGenApp;