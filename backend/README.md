# UPI Payment System Backend 💳

A high-performance, production-ready RESTful API for a UPI (Unified Payments Interface) system. This backend has been meticulously crafted with a focus on type safety, observability, and clean architecture.

## 🚀 Key Enhancements (Latest Refactor)

- **TypeScript Migration**: Full codebase migrated to TypeScript for robust type checking and improved developer experience.
- **Service Layer Architecture**: Business logic is decoupled from controllers into a dedicated Service Layer, ensuring cleaner, more testable code.
- **Expert Logging System**: Integrated **Winston** and **Morgan** for structured logging (Console + File transports) and real-time HTTP traffic monitoring.
- **Centralized Error Handling**: A global middleware captures and logs all application errors, providing consistent JSON responses to the client.
- **Modern ESM Syntax**: Fully utilizes ES Modules (`import`/`export`) throughout the project.

## ✨ Features

- **User Authentication**: Secure registration and login with JWT-based sessions.
- **Secure MPin Management**: Set and verify hashed 4-digit MPins for sensitive operations.
- **Wallet Operations**: Seamlessly add money, check balances, and pay bills.
- **Peer-to-Peer Transactions**: Real-time money transfers with full audit trails.
- **Interactive Documentation**: Auto-generated Swagger documentation at `/api-docs`.

## 🛠️ Tech Stack

- **Lanuage**: [TypeScript](https://www.typescriptlang.org/)
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Security**: JWT, BcryptJS
- **Logging**: [Winston](https://github.com/winstonjs/winston), [Morgan](https://github.com/expressjs/morgan)
- **API Docs**: [Swagger UI](https://swagger.io/)

## 📦 Installation & Setup

### 1. Prerequisities
- Node.js (v16+)
- MongoDB (Local or Atlas)

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/upi-payment
JWT_SECRET=your_ultra_secure_secret
NODE_ENV=development
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with `ts-node` and `nodemon` |
| `npm run build` | Compile TypeScript to JavaScript for production |
| `npm start` | Run the compiled production bundle |
| `npm run seed` | Seed the database with professional test data |
| `npm run swagger` | Regenerate API documentation |

## 📂 Project Structure (Expert Refactor)

```text
backend/
├── src/
│   ├── config/         # DB connection & system configs
│   ├── controllers/    # Request handlers (HTTP layer)
│   ├── services/       # CORE BUSINESS LOGIC (Service layer)
│   ├── middleware/     # Auth, Logging & Error handlers
│   ├── models/         # Mongoose schemas & interfaces
│   ├── routes/         # Express API routes
│   ├── utils/          # Logger, catchAsync & helpers
│   ├── app.ts          # Express configuration
│   └── index.ts        # Server entry point
├── logs/               # Persistent application logs
├── seed.ts             # Professional data seeder
└── swagger-output.json # UI Documentation schema
```

## 🧭 API Explorer

| Module | Endpoint | Method | Auth |
|--------|----------|--------|------|
| Auth | `/api/auth/register` | POST | 🔓 |
| Auth | `/api/auth/login` | POST | 🔓 |
| Auth | `/api/auth/set-mpin` | POST | 🔐 |
| Wallet | `/api/wallet/add-money` | POST | 🔐 |
| Transaction | `/api/transactions/send` | POST | 🔐 |

Visit `http://localhost:3000/api-docs` for full interactive documentation.

## 📄 License
This project is licensed under the ISC License.