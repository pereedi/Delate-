# Delate Backend System

A scalable, modular backend for the Delate SaaS productivity platform.

## Tech Stack
- **Node.js & Express**: Core framework
- **TypeScript**: Static typing and modern JS features
- **Prisma (MySQL)**: Primary ORM for relational data
- **DuckDB**: Embedded analytics engine for high-performance reporting
- **JWT**: Secure authentication with refresh tokens
- **Zod**: Input validation

## Project Structure
```
src/
├── common/             # Shared middleware and utilities
├── config/             # Database and environment config
├── modules/            # Domain-driven modules
│   ├── auth/           # Authentication logic
│   ├── tasks/          # Task management & delegation
│   ├── analytics/      # DuckDB reporting
│   └── ...             # Notifications, Credits, HR, LMS (Templates ready)
├── app.ts              # Express application setup
└── server.ts           # Server entry point
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` with your MySQL credentials.
   - Set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`.

3. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Run the Server**
   - Development mode:
     ```bash
     npm run dev
     ```
   - Production build:
     ```bash
     npm run build
     npm start
     ```

## API Endpoints

### Auth
- `POST /api/v1/auth/register`: Create a new user
- `POST /api/v1/auth/login`: Login and receive tokens

### Tasks
- `POST /api/v1/tasks`: Create a task (Protected)
- `GET /api/v1/tasks`: List user tasks (Protected)
- `POST /api/v1/tasks/delegate`: Delegate a task to another user (Protected, RBAC)

### Analytics
- `GET /api/v1/analytics/task-stats`: Get task performance metrics (Admin Only)

## Key Features Implemented
- **Modular DDD Architecture**: Built for scalability and maintainability.
- **RBAC Middleware**: Robust role-based access control.
- **Delegation System**: Assign tasks with authority levels and notifications.
- **Analytics Sync**: DuckDB integration for lightning-fast reporting.
