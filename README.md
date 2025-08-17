# Task Manager REST API

A comprehensive REST API for task management with user authentication, built using Express.js, MongoDB, and JWT authentication.

## Features

### Core Features
- **User Authentication**
  - User signup and login endpoints
  - JWT-based authentication for protected routes
  - Secure password hashing with bcrypt

- **Task Management (CRUD)**
  - Create tasks with title and completion status
  - Read all tasks for authenticated users
  - Read specific tasks by ID
  - Update task title and completion status
  - Delete tasks

- **Validation**
  - Request body validation using express-validator
  - Comprehensive error messages for invalid requests
  - Input sanitization and validation

### Extra Features
- **Health Check Endpoint** - Monitor API status and performance
- **Rate Limiting** - Protect against abuse
- **Security Headers** - Using helmet middleware
- **Pagination** - For task listing with customizable page size
- **Sorting** - Tasks can be sorted by various fields
- **Filtering** - Filter tasks by completion status

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt for password hashing, helmet for security headers
- **Validation**: express-validator
- **Rate Limiting**: express-rate-limit

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation

1. **Clone or download the project**
   ```bash
   cd "devtown api project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/task-manager
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the MONGODB_URI in .env

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication Routes

#### POST `/api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST `/api/auth/login`
Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "user_id",
      "username": "john_doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

### Task Routes (Protected - Requires JWT Token)

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

#### POST `/api/tasks`
Create a new task.

**Request Body:**
```json
{
  "title": "Complete project documentation"
}
```

#### GET `/api/tasks`
Get all tasks for the authenticated user.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `completed` (optional): Filter by completion status (true/false)
- `sortBy` (optional): Sort field (default: createdAt)
- `sortOrder` (optional): Sort order (asc/desc, default: desc)

#### GET `/api/tasks/:id`
Get a specific task by ID.

#### PUT `/api/tasks/:id`
Update a task.

**Request Body:**
```json
{
  "title": "Updated task title",
  "completed": true
}
```

#### DELETE `/api/tasks/:id`
Delete a task.

### Health Check Route

#### GET `/api/health`
Check API status and performance metrics.

**Response:**
```json
{
  "success": true,
  "message": "API is running",
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "uptime": "0h 5m 30s",
    "database": {
      "status": "connected",
      "connection": "localhost"
    },
    "memory": {
      "rss": "25 MB",
      "heapTotal": "15 MB",
      "heapUsed": "8 MB"
    },
    "environment": "development"
  }
}
```

## Error Handling

The API returns consistent error responses with appropriate HTTP status codes:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "field_name",
      "message": "Validation error message",
      "value": "invalid_value"
    }
  ]
}
```

## Validation Rules

### User Registration
- Username: 3-30 characters, alphanumeric + underscore only
- Email: Valid email format
- Password: Minimum 6 characters, must contain at least one number

### Task Creation/Update
- Title: 3-200 characters
- Completed: Boolean value

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Security Headers**: Helmet middleware for security
- **Input Validation**: Comprehensive request validation
- **CORS**: Cross-origin resource sharing enabled

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  completed: Boolean (default: false),
  user: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Development

### Project Structure
```
devtown api project/
├── models/
│   ├── User.js
│   └── Task.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── routes/
│   ├── auth.js
│   ├── tasks.js
│   └── health.js
├── server.js
├── package.json
├── .env
└── README.md
```

### Available Scripts
- `npm start`: Start the production server
- `npm run dev`: Start development server with nodemon
- `npm test`: Run tests (placeholder)

## Testing the API

You can test the API using tools like:
- Postman
- Insomnia
- cURL
- Thunder Client (VS Code extension)

### Example cURL Commands

**User Signup:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

**User Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Create Task (with token):**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"Test task"}'
```

## Deployment Considerations

1. **Environment Variables**: Update `.env` file with production values
2. **JWT Secret**: Use a strong, unique secret key
3. **Database**: Use MongoDB Atlas or production MongoDB instance
4. **Port**: Configure port through environment variables
5. **CORS**: Update CORS settings for production domains
6. **Rate Limiting**: Adjust rate limits based on expected traffic

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of the DevTown Bootcamp.

## Support

For questions or issues, please refer to the bootcamp materials or contact your instructor.
