# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Random Anime Profile (RAP) - A React + TypeScript web application that fetches and displays random anime character portraits in a responsive grid layout. Users can click on any portrait to view it in an enlarged modal.

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: styled-components
- **API**: waifu.pics API (https://api.waifu.pics/sfw/waifu)

## Development Commands

```bash
npm run dev      # Start development server (Vite)
npm run build    # TypeScript compilation + production build
npm run preview  # Preview production build locally
```

## Project Structure

```
src/
├── components/
│   ├── ImageGrid.tsx    # Grid layout for anime portraits
│   └── ImageModal.tsx   # Modal for enlarged image view
├── services/
│   └── animeApi.ts      # API service for fetching random anime images
├── styles/
│   └── GlobalStyles.ts  # Global styled-components styles
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main application component
└── main.tsx             # Application entry point
```

## Architecture

### Component Hierarchy

- **App.tsx**: Root component managing application state (images array, selected image, loading state)
- **ImageGrid.tsx**: Displays anime portraits in a responsive CSS Grid with hover effects
- **ImageModal.tsx**: Full-screen modal for viewing enlarged images, with Escape key and click-to-close functionality

### State Management

State is managed in the App component using React hooks:
- `images`: Array of fetched anime images
- `selectedImage`: Currently selected image for modal view
- `loading`: Loading state during API calls

### API Integration

The `animeApi.ts` service fetches random anime portraits from waifu.pics API. Each call to `fetchRandomAnimeImages(count)` makes multiple parallel requests to get the specified number of images.

### Styling Approach

All styling uses styled-components with:
- Global styles in `GlobalStyles.ts` (body, reset)
- Component-scoped styled components
- Transient props (prefixed with `$`) for dynamic styling
- CSS animations for loading spinner, modal fade-in, and hover effects

## Key Features

1. **Dynamic Loading**: Load more images on demand (12 at a time by default)
2. **Grid Layout**: Responsive grid that adapts to screen size
3. **Image Modal**: Click any image to view enlarged with smooth animations
4. **Keyboard Navigation**: Press Escape to close modal
5. **Loading States**: Visual feedback during image fetching
6. **Clear Function**: Remove all loaded images to start fresh
