# GradeBox

A minimalist system for recording and viewing student grades.

## Features

- Grade Management: Complete functionality for storing, updating, and displaying student grades

## Tech Stack

- React 18.3.1
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 6.26.2
- TanStack Query 5.59.20
- Axios 1.7.7
- Zustand 5.0.1
- React Hook Form 7.53.1
- Zod 3.23.8

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── app/                 # Application configuration
│   ├── App.tsx         # Root component
│   └── router.tsx      # Routing configuration
├── assets/             # Static assets
│   └── styles/         # Global styles
├── core/               # Shared components and utilities
│   ├── components/     # Generic UI components
│   ├── lib/           # Library configurations
│   ├── types/         # Global types
│   └── utils/         # Utility functions
├── domain/            # Business domains
├── pages/             # Page components
│   └── layouts/       # Layout components
└── main.tsx           # Application entry point
```

## API Configuration

The application connects to a REST API backend:

- Base URL: Configured via `VITE_API_URL`
- API Version: v1
- Endpoints:
  - External (public): `/api/v1/external`
  - Internal (authenticated): `/api/v1/internal`

## License

MIT