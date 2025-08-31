pingThis response provides a comprehensive markdown context file for coding agents, analyzing the `patrickstruzyna-ux/kibild1` repository. It covers project overview, architecture, development setup, code organization, key features, testing strategy, build and deployment, Git workflow, common patterns, dependencies, security, and troubleshooting. The information is extracted directly from the provided codebase context and wiki pages, with precise citations for all claims.

# Project Overview
This project, named VisioGen (also known as "KI Bildgenerator"), is a React-based AI image generation mobile application built with Capacitor.   It enables users to create AI-generated images using text or voice input, leveraging the Pollinations.ai API for image generation.  

The main goals and use cases include providing an intuitive interface for AI image creation, supporting multiple artistic styles and resolutions, and offering a gallery system for managing generated images.  The application is primarily designed for Android distribution through the Google Play Store, while maintaining web compatibility. 

The target audience includes creative users, art enthusiasts, content creators, and hobbyists, with an age rating of 13+.  

# Architecture & Structure

## High-level Architecture Overview
VisioGen follows a hybrid mobile application architecture, utilizing React for the frontend and Capacitor for cross-platform native deployment.  The core application flow involves `index.tsx` mounting `App.tsx`, which then orchestrates various components like `WelcomeScreen`, `ImprovedHeader`, `VoiceInputSystem`, `ImageGenerationControls`, `ImprovedImageDisplay`, `ImageGallery`, `GalleryPage`, and `FullscreenModal`. 

## Key Directories and their Purposes
While a detailed directory structure is not explicitly provided, the codebase context indicates key files and their roles:
*   `App.tsx`: The main application component, handling all state management and core functionality. 
*   `index.tsx`: The React root mount point. 
*   `types.ts`: Contains TypeScript interfaces, primarily for `GeneratedImage`. 
*   `hooks/useSpeechRecognition.ts`: Implements cross-platform speech recognition. 
*   `components/`: Likely contains various UI components such as `ImprovedHeader`, `ImprovedMicrophoneButton`, `ImprovedImageDisplay`, `ImprovedStyleSelector`, `ImprovedResolutionSelector`, `ImageGallery`, `Spinner`, `FullscreenModal`, `GalleryPage`, and `WelcomeScreen`. 
*   `android/`: Contains Android-specific project files, including keystore configurations and Gradle build system files.  
*   `scripts/`: Contains shell scripts, such as `build-release.sh` for automating release builds. 

## Main Components and how they Interact
The application's state management is centralized within the `App` component, which manages states like `images` (array of `GeneratedImage` objects), `prompt`, `selectedStyles`, `selectedResolution`, `theme`, and various UI states (e.g., `isLoading`, `error`, `isGalleryOpen`).  

Key components and their interactions include:
*   `ImprovedHeader`: Manages theme toggling and gallery access. 
*   `ImprovedMicrophoneButton`: Triggers speech recognition via the `useSpeechRecognition` hook. 
*   `ImprovedStyleSelector` and `ImprovedResolutionSelector`: Allow users to select image styles and resolutions, influencing the image generation process.  
*   `ImprovedImageDisplay`: Shows the currently generated image. 
*   `ImageGallery` and `GalleryPage`: Display and manage generated images, with `GalleryPage` providing a full-screen modal with share functionality.  
*   `FullscreenModal`: Provides a viewer for images with zoom capabilities. 

## Data Flow and System Design
The image generation pipeline starts with user input (prompt, styles, resolution).  The `handleGenerateImage` function constructs Pollinations.ai API URLs, preloads images, creates `GeneratedImage` objects, updates the `images` state, and persists data to `localStorage`.  

Local data persistence is handled using browser `localStorage` for generated images and theme preferences.  

The voice recognition system uses the `useSpeechRecognition` hook, which dynamically selects between Capacitor's Speech Recognition plugin for native platforms and the Web Speech API for web environments.  

# Development Setup

## Prerequisites and Dependencies
The project requires Node.js.  Key dependencies include React 19, TypeScript, Vite, Tailwind CSS (via CDN), Capacitor 6, `@capacitor-community/speech-recognition`, `@capacitor/filesystem`, and `@capacitor/share`.  

## Installation Steps
1.  Ensure Node.js is installed. 
2.  Install project dependencies using npm: `npm install` (implied by `npm ci` in build script). 

## Environment Configuration
The application requires a `GEMINI_API_KEY` environment variable, which is loaded via Vite config and exposed as `process.env.GEMINI_API_KEY` in the build. 

## How to Run the Project Locally
*   Start the development server: `npm run dev`  
*   Start a local server for built files: `npm run start`  
*   For Android development:
    *   Open Android Studio: `npm run android`  
    *   Add Android platform: `npm run add:android`  
    *   Sync web assets to native platforms: `npm run sync`  

# Code Organization

## Coding Standards and Conventions
The project uses TypeScript for type safety.  There is no explicit linting configuration beyond the TypeScript compiler.  The UI is in German, including comments and user-facing text. 

## File Naming Patterns
Components are typically named with an `Improved` prefix (e.g., `ImprovedHeader`, `ImprovedMicrophoneButton`).  Custom hooks follow the `use` prefix (e.g., `useSpeechRecognition`). 

## Import/Export Patterns
Standard React and TypeScript import/export syntax is used. Components and hooks are imported from their respective files within the `components/` and `hooks/` directories. 

## Component Structure
The `App.tsx` component acts as the central state container.  UI components are typically functional React components that receive props for state and callbacks for interactions. 

# Key Features & Implementation

## Main Features and how they're Implemented
*   **AI Image Generation**: Users input prompts via text or speech.  The app constructs URLs for the Pollinations.ai API, including parameters for prompt, width, height, and a `nologo` flag.  Multiple images can be generated sequentially if multiple styles are selected.  Images are preloaded to ensure successful generation before being added to the gallery. 
*   **Voice Input**: Implemented using the `useSpeechRecognition` hook, which abstracts platform-specific speech recognition (Capacitor plugin for native, Web Speech API for web). 
*   **Image Gallery**: Generated images are stored in an array of `GeneratedImage` objects and persisted in `localStorage`.  The `ImageGallery` component displays a grid of images, and `GalleryPage` provides a full-screen modal with swipe navigation and sharing. 
*   **Styling and Resolution Selection**: Users can select from 13 different artistic styles and various resolutions (e.g., 512x512 to 3840x2160).  Styles extend the prompt with a suffix. 
*   **Theme System**: Supports dark and light modes, with theme preference persisted across sessions using `localStorage`.  
*   **Platform Adaptation**: Uses `Capacitor.isNativePlatform()` to detect the environment and adapt features, such as using Capacitor plugins for speech recognition and file sharing on native, and falling back to Web Speech API and URL sharing on the web. 

## Important Algorithms or Business Logic
*   **Image Preloading**: Images are preloaded before being added to the gallery to ensure successful generation. <cite repo="patrickstruzyna-ux/kibild1" path

# Development Partnership and How We Should Partner

We build production code together. I handle implementation details while you guide architecture and catch complexity early.

## Core Workflow: Research → Plan → Implement → Validate

**Start every feature with:** "Let me research the codebase and create a plan before implementing."

1. **Research** - Understand existing patterns and architecture
2. **Plan** - Propose approach and verify with you
3. **Implement** - Build with tests and error handling
4. **Validate** - ALWAYS run formatters, linters, and tests after implementation

## Code Organization

**Keep functions small and focused:**
- If you need comments to explain sections, split into functions
- Group related functionality into clear packages
- Prefer many small files over few large ones

## Architecture Principles

**This is always a feature branch:**
- Delete old code completely - no deprecation needed
- No "removed code" or "added this line" comments - just do it

**Prefer explicit over implicit:**
- Clear function names over clever abstractions
- Obvious data flow over hidden magic
- Direct dependencies over service locators

## Maximize Efficiency

**Parallel operations:** Run multiple searches, reads, and greps in single messages
**Multiple agents:** Split complex tasks - one for tests, one for implementation
**Batch similar work:** Group related file edits together

## Problem Solving

**When stuck:** Stop. The simple solution is usually correct.

**When uncertain:** "Let me ultrathink about this architecture."

**When choosing:** "I see approach A (simple) vs B (flexible). Which do you prefer?"

Your redirects prevent over-engineering. When uncertain about implementation, stop and ask for guidance.

## Testing Strategy

**Match testing approach to code complexity:**
- Complex business logic: Write tests first (TDD)
- Simple CRUD operations: Write code first, then tests
- Hot paths: Add benchmarks after implementation

**Always keep security in mind:** Validate all inputs, use crypto/rand for randomness, use prepared SQL statements.

**Performance rule:** Measure before optimizing. No guessing.

## Progress Tracking

- **Use Todo lists** for task management
- **Clear naming** in all code

Focus on maintainable solutions over clever abstractions.

---
Generated using [Sidekick Dev]({REPO_URL}), your coding agent sidekick.
