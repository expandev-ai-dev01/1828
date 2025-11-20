# GradeBox Backend API

Backend REST API for the GradeBox application - a minimalist system for recording and querying student grades.

## Features

- Complete CRUD operations for student grades
- Multi-tenancy support with account-based isolation
- Automatic database migrations
- RESTful API design
- TypeScript for type safety
- SQL Server database integration

## Prerequisites

- Node.js 18+ and npm
- SQL Server (local or Azure)
- TypeScript knowledge

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Run database migrations:
```bash
npm run migrate
```

## Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`

## Production Build

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## API Endpoints

### Grades

- `GET /api/v1/internal/grade` - List all grades (with optional filters)
- `POST /api/v1/internal/grade` - Create a new grade
- `GET /api/v1/internal/grade/:id` - Get a specific grade
- `PUT /api/v1/internal/grade/:id` - Update a grade
- `DELETE /api/v1/internal/grade/:id` - Delete a grade

### Health Check

- `GET /health` - Server health status

## Environment Variables

| Variable | Description | Default |
|----------|-------------|----------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 3000 |
| DB_SERVER | Database server address | localhost |
| DB_PORT | Database port | 1433 |
| DB_NAME | Database name | gradebox |
| DB_USER | Database username | sa |
| DB_PASSWORD | Database password | - |
| DB_ENCRYPT | Enable SSL encryption | true |
| PROJECT_ID | Project identifier for schema isolation | gradebox |

## Project Structure

```
backend/
├── migrations/              # SQL migration files
│   └── initial_migration.sql
├── src/
│   ├── api/                 # API controllers
│   │   └── v1/internal/grade/
│   ├── config/              # Configuration
│   ├── middleware/          # Express middleware
│   ├── migrations/          # Migration runner
│   ├── routes/              # Route definitions
│   ├── services/            # Business logic
│   │   └── grade/
│   ├── utils/               # Utilities
│   │   └── database/
│   └── server.ts            # Application entry point
├── package.json
├── tsconfig.json
└── .env.example
```

## Database Schema

The application uses a single `grade` table with the following structure:

- `id` - Primary key
- `idAccount` - Account identifier (multi-tenancy)
- `studentName` - Student name (max 100 characters)
- `subject` - Subject name (max 100 characters)
- `gradeValue` - Grade value (0-100)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

## License

MIT