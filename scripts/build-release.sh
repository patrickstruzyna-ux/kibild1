#!/bin/bash

# KI Bildgenerator - Release Build Script
# Dieses Skript erstellt eine produktionsreife APK/AAB für den Play Store

set -e  # Exit on any error

echo "🚀 Starting KI Bildgenerator Release Build..."

# Farben für Output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Funktionen
print_step() {
    echo -e "${BLUE}📋 $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Schritt 1: Abhängigkeiten prüfen
print_step "Checking dependencies..."

if ! command -v npm &> /dev/null; then
    print_error "npm is not installed"
    exit 1
fi

if ! command -v npx &> /dev/null; then
    print_error "npx is not installed"
    exit 1
fi

print_success "Dependencies check passed"

# Schritt 2: Clean build
print_step "Cleaning previous builds..."
rm -rf dist/
rm -rf android/app/build/
print_success "Clean completed"

# Schritt 3: Install dependencies
print_step "Installing dependencies..."
npm ci
print_success "Dependencies installed"

# Schritt 4: Build web assets
print_step "Building web assets..."
npm run build
print_success "Web assets built"

# Schritt 5: Sync with Capacitor
print_step "Syncing with Capacitor..."
npx cap sync android
print_success "Capacitor sync completed"

# Schritt 6: Check for keystore
print_step "Checking for keystore..."
if [ ! -f "android/key.properties" ]; then
    print_warning "key.properties not found!"
    print_warning "Please create android/key.properties with your keystore information"
    print_warning "See android/key-generation-guide.md for instructions"
    exit 1
fi
print_success "Keystore configuration found"

# Schritt 7: Build Android Release
print_step "Building Android Release..."
cd android

# Build AAB (recommended for Play Store)
print_step "Building Android App Bundle (AAB)..."
./gradlew bundleRelease
if [ $? -eq 0 ]; then
    print_success "AAB build completed successfully"
    AAB_PATH="app/build/outputs/bundle/release/app-release.aab"
    if [ -f "$AAB_PATH" ]; then
        AAB_SIZE=$(du -h "$AAB_PATH" | cut -f1)
        print_success "AAB created: $AAB_PATH ($AAB_SIZE)"
    fi
else
    print_error "AAB build failed"
    exit 1
fi

# Build APK (for testing)
print_step "Building APK..."
./gradlew assembleRelease
if [ $? -eq 0 ]; then
    print_success "APK build completed successfully"
    APK_PATH="app/build/outputs/apk/release/app-release.apk"
    if [ -f "$APK_PATH" ]; then
        APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
        print_success "APK created: $APK_PATH ($APK_SIZE)"
    fi
else
    print_error "APK build failed"
    exit 1
fi

cd ..

# Schritt 8: Verify builds
print_step "Verifying builds..."

# Check AAB
if [ -f "android/app/build/outputs/bundle/release/app-release.aab" ]; then
    print_success "AAB file verified"
else
    print_error "AAB file not found"
    exit 1
fi

# Check APK
if [ -f "android/app/build/outputs/apk/release/app-release.apk" ]; then
    print_success "APK file verified"
else
    print_error "APK file not found"
    exit 1
fi

# Schritt 9: Summary
echo ""
echo "🎉 Build completed successfully!"
echo ""
echo "📦 Output files:"
echo "   AAB (for Play Store): android/app/build/outputs/bundle/release/app-release.aab"
echo "   APK (for testing):    android/app/build/outputs/apk/release/app-release.apk"
echo ""
echo "📋 Next steps:"
echo "   1. Test the APK on different devices"
echo "   2. Upload the AAB to Google Play Console"
echo "   3. Fill out the store listing"
echo "   4. Submit for review"
echo ""
print_success "Release build process completed!"
