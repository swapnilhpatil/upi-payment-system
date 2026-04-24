# UPI Payment System Monorepo

A full-stack UPI-style payment system implemented as a monolithic repository.

## Project Structure

- **[frontend/](./frontend)**: Next.js 15 application providing a premium dashboard and payment UI.
- **[backend/](./backend)**: Express.js & TypeScript API handling authentication, wallet logic, and transaction history.

## Quick Start

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or via Atlas)

### 2. Installation
Install all dependencies from the root:
```bash
npm install
```

### 3. Development
Run both applications simultaneously:
```bash
npm run dev:backend
npm run dev:frontend
```

## Workspaces

This project uses **npm workspaces** to manage dependencies and shared scripts.
- **Backend**: Port 5001
- **Frontend**: Port 3000

## License
ISC
