# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based AI image generator mobile app built with Capacitor. The app allows users to create images using speech-to-text input or typed prompts, powered by the Pollinations.ai API. It supports multiple artistic styles, different resolutions, and includes a gallery system for managing generated images.

## Key Technologies

- **React 19** with TypeScript
- **Capacitor 6** for cross-platform mobile deployment
- **Vite** for development and build tooling
- **Tailwind CSS** for styling (via CDN in index.html)
- **Pollinations.ai** API for image generation
- **@capacitor-community/speech-recognition** for voice input
- **@capacitor/filesystem** and **@capacitor/share** for native features

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start local server for built files
npm run start

# Android development
npm run android          # Open Android Studio
npm run add:android      # Add Android platform
npm run sync            # Sync web assets to native platforms
npm run build:android   # Build for Android deployment
```

## Architecture

### Core Application Structure

- **App.tsx**: Main application component containing all state management and core functionality
- **index.tsx**: React root mount point
- **types.ts**: TypeScript interfaces (primarily `GeneratedImage`)

### Key Components

- **Header**: App navigation with theme toggle and gallery access
- **MicrophoneButton**: Voice input control with platform detection
- **StyleSelector**: Multi-select dropdown for artistic styles
- **ResolutionSelector**: Dropdown for image resolution options
- **ImageGallery**: Grid display of generated images (preview mode)
- **GalleryPage**: Full-screen gallery modal with share functionality
- **FullscreenModal**: Image viewer with zoom capabilities
- **ImageCard**: Individual image display component

### Custom Hooks

- **useSpeechRecognition**: Cross-platform speech recognition (Web Speech API for web, Capacitor plugin for mobile)

### State Management

The app uses React useState for all state management:

- `images`: Array of GeneratedImage objects stored in localStorage
- `prompt`: Current text input for image generation
- `selectedStyles`: Array of selected style IDs from STYLES constant
- `selectedResolution`: Selected resolution ID from RESOLUTIONS constant
- `theme`: 'light' or 'dark' theme preference
- UI state: loading, error, fullscreen, gallery modal states

### Data Persistence

- Generated images are stored in browser localStorage
- Theme preference persists across sessions
- No backend database - all data is client-side

### Image Generation Flow

1. User inputs prompt via text or speech
2. App constructs API URLs using Pollinations.ai format:
   `https://image.pollinations.ai/prompt/{encodedPrompt}?width={w}&height={h}&nologo=true`
3. Multiple images generated sequentially if multiple styles selected
4. Images preloaded to ensure successful generation before adding to gallery
5. New images automatically become the main displayed image

### Platform Detection

The app detects native vs web environment using `Capacitor.isNativePlatform()`:
- **Native**: Uses Capacitor plugins for speech recognition and file sharing
- **Web**: Falls back to Web Speech API and URL sharing

### Styling System

Uses Tailwind CSS with a dynamic theme system:
- Theme classes computed in `themeClasses` object
- Consistent color scheme across components
- Responsive design with mobile-first approach

## Environment Configuration

- Requires `GEMINI_API_KEY` environment variable (loaded via Vite config)
- API key exposed as `process.env.GEMINI_API_KEY` in build

## Android Build Configuration

- App ID: `com.ki.bildgenerator`
- Keystore files and signing configuration in `android/` directory
- Build tools require JDK 17 (included in `jdk-17/` directory)
- Uses Gradle build system with Capacitor integration

## Development Notes

- No test suite currently implemented
- No linting configuration beyond TypeScript compiler
- German language UI (comments and user-facing text)
- Images generated at various resolutions from 512x512 to 3840x2160
- Supports 13 different artistic styles including photorealistic, anime, oil painting, etc.