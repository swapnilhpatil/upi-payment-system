# UPI Payment System - Frontend

A premium, high-performance UPI payment dashboard built with Next.js 15, Tailwind CSS, and Framer Motion.

## Features

- **Dynamic Dashboard**: Financial overview with glassmorphism aesthetics.
- **Transaction Ledger**: Real-time filtering and searching of past payments using `useMemo` for high performance.
- **Secure Authentication**: JWT-based auth flow with robust route protection.
- **MPIN Management**: Secure setup and validation for critical actions.
- **Premium UI**: Dark mode optimized with custom gradients and micro-animations.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + Custom Utilities
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the application.

## API Integration

The frontend expects a running Express backend at `http://localhost:5001`. Ensure the backend is started before using authentication or transaction features.
