# AI-Powered Drug Discovery Frontend

A sleek, responsive web frontend for a Drug Discovery AI platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Elegant Landing Page**: Hero section with molecular animations and feature cards
- **Prediction Interface**: SMILES input validation and real-time molecular analysis
- **Interactive Results**: Visual prediction cards, molecular structure display, and analysis panels
- **Explainable AI**: Per-atom attributions and feature importance visualization
- **Modern UI/UX**: Responsive design with smooth animations using Framer Motion
- **Navigation**: Tabbed interface for different sections (Predict, Explainability, Model Architecture, Cached Embeddings)

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Landing page
│   └── predict/
│       └── page.tsx         # Main prediction interface
├── components/
│   ├── AnalysisPanel.tsx    # Expandable analysis sections
│   ├── MolecularImage.tsx   # Molecular structure display
│   └── PredictionCard.tsx   # Prediction results and loading states
├── services/
│   └── api.ts               # Backend API integration
├── types/
│   └── index.ts             # TypeScript type definitions
└── utils/
    └── molecular.ts          # Molecular analysis utilities
```

## Key Components

### Landing Page (`app/page.tsx`)
- Animated hero section with floating particles
- Feature cards highlighting platform capabilities
- Smooth transitions and modern design

### Prediction Interface (`app/predict/page.tsx`)
- SMILES string input with validation
- File upload support for .sdf/.mol files
- Real-time loading states and results display
- Tabbed navigation for different sections

### Analysis Panel (`components/AnalysisPanel.tsx`)
- Expandable sections for molecular descriptors
- Per-atom attribution visualization with color coding
- Model confidence indicators

## API Integration

The frontend is designed to work with a backend API that provides:
- Molecular property predictions
- Generated molecular images
- Feature attributions and explanations
- Cached embedding management

Configure the API endpoint in `services/api.ts`:
```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
```

## Styling

The project uses Tailwind CSS with a custom color palette:
- Primary: Blue tones for main actions and highlights
- Secondary: Gray tones for text and backgrounds
- Custom animations for floating particles and smooth transitions

## Responsive Design

The interface is fully responsive and works seamlessly across:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Future Enhancements

- 3D molecular visualization integration
- Real-time collaboration features
- Advanced filtering and search capabilities
- Export functionality for analysis results
- User authentication and project management