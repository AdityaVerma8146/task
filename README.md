# Express.js REST API

A simple REST API built with Express.js featuring middleware, array-based data storage, and full CRUD operations.

## Features

- ✅ Express.js server
- ✅ CRUD endpoints (Create, Read, Update, Delete)
- ✅ Custom middleware (logging, headers)
- ✅ Request validation
- ✅ Array-based data storage
- ✅ Error handling
- ✅ JSON responses
- ✅ Status codes

## Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) For development with auto-reload:
```bash
npm install --save-dev nodemon
```

## Running the Server

**Development mode (with hot reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will start on `http://localhost:3000`

## API Endpoints

### 1. Health Check
```
GET /api/health
```
Returns API status.

### 2. Get All Users
```
GET /api/users
```
Returns list of all users.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  ],
  "count": 1
}
```

### 3. Get User by ID
```
GET /api/users/:id
```
Returns a specific user by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 4. Create New User
```
POST /api/users
```

**Request Body:**
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 3,
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }
}
```

### 5. Update User
```
PUT /api/users/:id
```

**Request Body:**
```json
{
  "name": "Alice Smith",
  "email": "alice.smith@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 3,
    "name": "Alice Smith",
    "email": "alice.smith@example.com"
  }
}
```

### 6. Delete User
```
DELETE /api/users/:id
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 3,
    "name": "Alice Smith",
    "email": "alice.smith@example.com"
  }
}
```

## Middleware Implemented

1. **JSON Body Parser** - `express.json()` - Parses incoming JSON requests
2. **URL-Encoded Parser** - `express.urlencoded()` - Parses form data
3. **Custom Logging Middleware** - Logs timestamp, method, and path for each request
4. **Custom Header Middleware** - Adds API version and powered-by headers to responses
5. **Error Handling Middleware** - Catches and handles errors gracefully

## Testing with cURL

```bash
# Get all users
curl http://localhost:3000/api/users

# Get user by ID
curl http://localhost:3000/api/users/1

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob Wilson","email":"bob@example.com"}'

# Update user
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated","email":"john.updated@example.com"}'

# Delete user
curl -X DELETE http://localhost:3000/api/users/2

# Health check
curl http://localhost:3000/api/health
```

## Testing with Postman

1. Import the endpoints as shown above
2. Set request method (GET, POST, PUT, DELETE)
3. Add JSON body for POST/PUT requests
4. Click Send

## Data Storage

All user data is stored in a JavaScript array in memory:
```javascript
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
];
```

**Note:** Data is reset when the server restarts. For persistence, use a database like MongoDB or PostgreSQL.

## Project Structure

```
Task2/
├── package.json      # Project dependencies
├── server.js         # Main server file with all routes and middleware
└── README.md         # This file
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

All responses follow this format:
```json
{
  "success": true/false,
  "message": "Description",
  "data": {...}
}
```

## License

ISC
