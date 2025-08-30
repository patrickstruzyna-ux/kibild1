
import { useState, useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

// Define the interface for the Web Speech Recognition API
interface WebSpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((this: WebSpeechRecognition, ev: any) => any) | null;
  onerror: ((this: WebSpeechRecognition, ev: any) => any) | null;
  onend: ((this: WebSpeechRecognition, ev: Event) => any) | null;
}

// Extend Window interface
declare global {
  interface Window {
    SpeechRecognition: { new(): WebSpeechRecognition; };
    webkitSpeechRecognition: { new(): WebSpeechRecognition; };
  }
}

export const useSpeechRecognition = (onTranscriptReady: (transcript: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const [hasSupport, setHasSupport] = useState(false);
  const recognitionRef = useRef<WebSpeechRecognition | null>(null);
  const isNative = Capacitor.isNativePlatform();

  useEffect(() => {
    const initializeSpeechRecognition = async () => {
      if (isNative) {
        // Native platform - use Capacitor plugin
        try {
          const available = await SpeechRecognition.available();
          if (available) {
            await SpeechRecognition.requestPermissions();
            setHasSupport(true);
          } else {
            console.warn("Speech Recognition is not available on this device.");
            setHasSupport(false);
          }
        } catch (error) {
          console.error("Error initializing native speech recognition:", error);
          setHasSupport(false);
        }
      } else {
        // Web platform - use Web Speech API
        const WebSpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!WebSpeechRecognitionAPI) {
          console.warn("Speech Recognition API is not supported in this browser.");
          setHasSupport(false);
          return;
        }

        const recognition = new WebSpeechRecognitionAPI();
        recognition.continuous = false;
        recognition.lang = 'de-DE';
        recognition.interimResults = false;

        recognition.onresult = (event) => {
          const transcript = event.results[event.results.length - 1][0].transcript.trim();
          onTranscriptReady(transcript);
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
        setHasSupport(true);
      }
    };

    initializeSpeechRecognition();
  }, [onTranscriptReady, isNative]);

  const startListening = useCallback(async () => {
    if (!hasSupport || isListening) return;

    try {
      setIsListening(true);

      if (isNative) {
        // Native platform - use Capacitor plugin
        const result = await SpeechRecognition.start({
          language: 'de-DE',
          maxResults: 1,
          prompt: 'Sprechen Sie jetzt...',
          partialResults: false,
          popup: false
        });

        if (result.matches && result.matches.length > 0) {
          onTranscriptReady(result.matches[0]);
        }
        setIsListening(false);
      } else {
        // Web platform - use Web Speech API
        if (recognitionRef.current) {
          recognitionRef.current.start();
        }
      }
    } catch (error) {
      console.error("Could not start speech recognition:", error);
      setIsListening(false);
    }
  }, [hasSupport, isListening, isNative, onTranscriptReady]);

  const stopListening = useCallback(async () => {
    if (!isListening) return;

    try {
      if (isNative) {
        // Native platform - use Capacitor plugin
        await SpeechRecognition.stop();
      } else {
        // Web platform - use Web Speech API
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
      }
      setIsListening(false);
    } catch (error) {
      console.error("Could not stop speech recognition:", error);
      setIsListening(false);
    }
  }, [isListening, isNative]);

  return {
    isListening,
    startListening,
    stopListening,
    hasSupport,
  };
};
