# Todo Application Backend

A RESTful API backend for a Todo application built with Express.js and MongoDB.

## Features

- User authentication with JWT
- CRUD operations for todos
- Activity logging for todo changes
- Filtering, sorting, and pagination
- Input validation
- Security features (helmet, cors, rate limiting)

## Prerequisites

- Node.js >= 18
- MongoDB
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory (see `.env.example` for required variables):
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your_secure_secret_here
   CORS_ORIGIN=http://localhost:3000
   NODE_ENV=development
   ```

## Running the Application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Seed demo data:

```bash
npm run seed
```

## API Endpoints

### Auth Routes

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get authenticated user

### Todo Routes

- `POST /api/todos` - Create todo
- `GET /api/todos` - List todos (with filtering & sorting)
- `GET /api/todos/:id` - Get single todo
- `PATCH /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### Activity Routes

- `GET /api/activities` - List activities
- `POST /api/activities` - Create custom activity

### Other Routes

- `GET /api/health` - Health check endpoint

## Query Parameters

### Todos List

- `page` (default: 1)
- `limit` (default: 5)
- `q` (search in name)
- `status` ('todo'|'progress'|'completed')
- `hideCompleted` (boolean, default: true)
- `sort` ('date_asc'|'date_desc'|'priority_asc'|'priority_desc')

### Activities List

- `page` (default: 1)
- `limit` (default: 5)
- `q` (search in name)
- `sort` ('date_asc'|'date_desc')
- `todoId` (filter by todo)

## Example Requests

### Register User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secure123"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "secure123"
  }'
```

### Create Todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Complete project",
    "priority": 1
  }'
```

### List Todos

```bash
curl http://localhost:3000/api/todos?page=1&limit=5&sort=priority_desc \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Security

The application implements several security measures:

- Password hashing with bcrypt
- JWT authentication
- CORS protection
- Helmet security headers
- Rate limiting
- Input validation
- MongoDB injection prevention

## Development

To run the application in development mode with hot reload:

```bash
npm run dev
```

## Testing

You can use the provided curl examples or tools like Postman to test the API endpoints.

For quick testing, you can seed the database with demo data:

```bash
npm run seed
```

Demo credentials after seeding:

- Email: demo@example.com
- Password: demo123
