# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

Currently, this API does not require authentication. All endpoints are publicly accessible.

## Endpoints

### Health Check

Check if the server is running.

**Endpoint:** `GET /api/health`

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

### Get All Users

Retrieve a list of all users.

**Endpoint:** `GET /api/users`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "6584ab12cd3f5e1a2b3c4d5e",
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30,
      "address": "123 Main St, New York",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "_id": "6584ab12cd3f5e1a2b3c4d5f",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "age": 28,
      "address": "456 Oak Ave, Los Angeles",
      "createdAt": "2024-01-15T11:00:00.000Z",
      "updatedAt": "2024-01-15T11:00:00.000Z"
    }
  ]
}
```

---

### Get User by ID

Retrieve a specific user by their ID.

**Endpoint:** `GET /api/users/:id`

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the user

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "6584ab12cd3f5e1a2b3c4d5e",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "address": "123 Main St, New York",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Invalid user ID"
}
```

---

### Create User

Create a new user.

**Endpoint:** `POST /api/users`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "address": "123 Main St, New York"
}
```

**Validation Rules:**
- `name`: Required, 2-50 characters
- `email`: Required, must be a valid email, unique
- `age`: Required, number between 1-150
- `address`: Required, 5-200 characters

**Success Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "6584ab12cd3f5e1a2b3c4d5e",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "address": "123 Main St, New York",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (400) - Missing Fields:**
```json
{
  "success": false,
  "message": "Please provide all required fields: name, email, age, and address"
}
```

**Error Response (400) - Validation Error:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Name must be at least 2 characters",
    "Please provide a valid email"
  ]
}
```

**Error Response (400) - Duplicate Email:**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

---

### Update User

Update an existing user's information.

**Endpoint:** `PUT /api/users/:id`

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the user

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "age": 31,
  "address": "123 Main St, Apt 2, New York"
}
```

**Validation Rules:** Same as Create User

**Success Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "6584ab12cd3f5e1a2b3c4d5e",
    "name": "John Doe Updated",
    "email": "john.updated@example.com",
    "age": 31,
    "address": "123 Main St, Apt 2, New York",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

**Error Response (400) - Email in Use:**
```json
{
  "success": false,
  "message": "Email already in use"
}
```

---

### Delete User

Delete a user from the database.

**Endpoint:** `DELETE /api/users/:id`

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the user

**Success Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "_id": "6584ab12cd3f5e1a2b3c4d5e",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "address": "123 Main St, New York",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

---

## Error Handling

All endpoints follow a consistent error response format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (only in development mode)"
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error, invalid data)
- `404` - Not Found
- `500` - Internal Server Error

## Testing with cURL

### Get All Users
```bash
curl -X GET http://localhost:5000/api/users
```

### Create User
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "age": 25,
    "address": "123 Test St"
  }'
```

### Update User
```bash
curl -X PUT http://localhost:5000/api/users/YOUR_USER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "email": "updated@example.com",
    "age": 26,
    "address": "456 Updated St"
  }'
```

### Delete User
```bash
curl -X DELETE http://localhost:5000/api/users/YOUR_USER_ID
```

## Testing with Postman

Import the following collection URL or manually create requests using the endpoints above:
- Base URL: `http://localhost:5000`
- Set header: `Content-Type: application/json`
- For POST and PUT requests, add the JSON body as shown above

## Rate Limiting

Currently, there is no rate limiting implemented. This should be added for production use.

## CORS

CORS is enabled for all origins in development. Configure the `CORS_ORIGIN` environment variable for production.
