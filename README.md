# Zorvyn Finance Backend

Simple backend project for the Zorvyn company assignment.

This project is built with:

- Node.js
- Express.js
- MongoDB
- Mongoose

It includes:

- User management
- Role based access control
- Finance record CRUD APIs
- Dashboard summary APIs
- Simple mock authentication using `x-user-id`

## Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB
- ODM: Mongoose
- Logging: Morgan
- Environment config: Dotenv

## Roles in the System

- `admin`: can manage users and finance records
- `analyst`: can read finance records and dashboard insights
- `viewer`: can read dashboard summary only

## Project Structure

```text
src/
  config/
  controllers/
  middlewares/
  models/
  routes/
  utils/
```

## Setup

### 1. Install dependencies

```bash
npm.cmd install
```

### 2. Create `.env`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/zorvyn_finance_db
```

### 3. Start MongoDB

Make sure your local MongoDB server is running.

### 4. Start the backend

```bash
npm.cmd run dev
```

Server base URL:

```text
http://127.0.0.1:5000
```

Live API documentation URL after deployment:

```text
https://your-deployed-app-url/api-docs
```

## Authentication Flow

This project does not use login or JWT.

Instead, it uses a simple header based mock authentication flow:

1. Call `POST /api/users/bootstrap-admin`
2. Copy the returned admin user `_id`
3. Send that `_id` in every protected API using header `x-user-id`

Example:

```text
x-user-id: 6610abcd1234abcd1234abcd
```

## API Summary

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/` | Public |
| GET | `/health` | Public |
| GET | `/api-docs` | Public |
| POST | `/api/users/bootstrap-admin` | Public |
| GET | `/api/auth/me` | Logged in user |
| POST | `/api/users` | Admin |
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Admin |
| PATCH | `/api/users/:id` | Admin |
| DELETE | `/api/users/:id` | Admin |
| POST | `/api/records` | Admin |
| GET | `/api/records` | Analyst, Admin |
| GET | `/api/records/:id` | Analyst, Admin |
| PATCH | `/api/records/:id` | Admin |
| DELETE | `/api/records/:id` | Admin |
| GET | `/api/dashboard/summary` | Viewer, Analyst, Admin |
| GET | `/api/dashboard/trends/monthly` | Viewer, Analyst, Admin |

## API Documentation

### 1. Welcome API

#### `GET /`

Purpose:
Returns a simple welcome message.

Sample response:

```json
{
  "message": "Welcome to the Zorvyn Finance Backend API"
}
```

### 2. Health Check API

#### `GET /health`

Purpose:
Checks if the server is running.

Sample response:

```json
{
  "success": true,
  "message": "Server is healthy"
}
```

### 3. Bootstrap Admin API

#### `POST /api/users/bootstrap-admin`

Purpose:
Creates the first admin user. This can be used only once.

Request body:

```json
{
  "name": "Admin User",
  "email": "admin@example.com"
}
```

Sample cURL:

```bash
curl -X POST http://127.0.0.1:5000/api/users/bootstrap-admin ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Admin User\",\"email\":\"admin@example.com\"}"
```

Success response:

```json
{
  "success": true,
  "message": "First admin created successfully",
  "data": {
    "_id": "USER_ID",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin",
    "status": "active"
  }
}
```

Important:
Save the returned `_id`. You will use it as `x-user-id` for protected APIs.

### Live API Documentation

#### `GET /api-docs`

Purpose:
Opens a browser friendly HTML page that explains all available APIs, access roles, headers, and example requests.

Use this URL in your assignment form after deployment:

```text
https://your-deployed-app-url/api-docs
```

### 4. Current User API

#### `GET /api/auth/me`

Purpose:
Returns the details of the currently acting user.

Required header:

```text
x-user-id: YOUR_USER_ID
```

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/auth/me ^
  -H "x-user-id: YOUR_USER_ID"
```

### 5. User Management APIs

These APIs are `admin only`.

#### `POST /api/users`

Purpose:
Create a new user.

Required header:

```text
x-user-id: YOUR_ADMIN_ID
```

Request body:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "role": "analyst",
  "status": "active"
}
```

Sample cURL:

```bash
curl -X POST http://127.0.0.1:5000/api/users ^
  -H "Content-Type: application/json" ^
  -H "x-user-id: YOUR_ADMIN_ID" ^
  -d "{\"name\":\"Rahul\",\"email\":\"rahul@example.com\",\"role\":\"analyst\",\"status\":\"active\"}"
```

#### `GET /api/users`

Purpose:
Get all users.

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/users ^
  -H "x-user-id: YOUR_ADMIN_ID"
```

#### `GET /api/users/:id`

Purpose:
Get one user by id.

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/users/USER_ID ^
  -H "x-user-id: YOUR_ADMIN_ID"
```

#### `PATCH /api/users/:id`

Purpose:
Update user details like `name`, `email`, `role`, or `status`.

Request body example:

```json
{
  "role": "viewer",
  "status": "active"
}
```

Sample cURL:

```bash
curl -X PATCH http://127.0.0.1:5000/api/users/USER_ID ^
  -H "Content-Type: application/json" ^
  -H "x-user-id: YOUR_ADMIN_ID" ^
  -d "{\"role\":\"viewer\",\"status\":\"active\"}"
```

Note:
An admin cannot make their own account inactive.

#### `DELETE /api/users/:id`

Purpose:
Delete a user.

Sample cURL:

```bash
curl -X DELETE http://127.0.0.1:5000/api/users/USER_ID ^
  -H "x-user-id: YOUR_ADMIN_ID"
```

Note:
An admin cannot delete their own account.

### 6. Finance Record APIs

#### `POST /api/records`

Access:
`admin`

Purpose:
Create a finance record.

Request body:

```json
{
  "amount": 15000,
  "type": "income",
  "category": "Salary",
  "date": "2026-04-01",
  "notes": "April salary"
}
```

Sample cURL:

```bash
curl -X POST http://127.0.0.1:5000/api/records ^
  -H "Content-Type: application/json" ^
  -H "x-user-id: YOUR_ADMIN_ID" ^
  -d "{\"amount\":15000,\"type\":\"income\",\"category\":\"Salary\",\"date\":\"2026-04-01\",\"notes\":\"April salary\"}"
```

#### `GET /api/records`

Access:
`analyst`, `admin`

Purpose:
Get finance records with optional filters.

Optional query params:

- `type`
- `category`
- `startDate`
- `endDate`

Example:

```text
/api/records?type=expense&category=Food&startDate=2026-04-01&endDate=2026-04-30
```

Sample cURL:

```bash
curl "http://127.0.0.1:5000/api/records?type=expense&category=Food&startDate=2026-04-01&endDate=2026-04-30" ^
  -H "x-user-id: YOUR_ANALYST_OR_ADMIN_ID"
```

#### `GET /api/records/:id`

Access:
`analyst`, `admin`

Purpose:
Get one finance record by id.

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/records/RECORD_ID ^
  -H "x-user-id: YOUR_ANALYST_OR_ADMIN_ID"
```

#### `PATCH /api/records/:id`

Access:
`admin`

Purpose:
Update a finance record.

Request body example:

```json
{
  "amount": 18000,
  "notes": "Updated salary"
}
```

Sample cURL:

```bash
curl -X PATCH http://127.0.0.1:5000/api/records/RECORD_ID ^
  -H "Content-Type: application/json" ^
  -H "x-user-id: YOUR_ADMIN_ID" ^
  -d "{\"amount\":18000,\"notes\":\"Updated salary\"}"
```

#### `DELETE /api/records/:id`

Access:
`admin`

Purpose:
Delete a finance record.

Sample cURL:

```bash
curl -X DELETE http://127.0.0.1:5000/api/records/RECORD_ID ^
  -H "x-user-id: YOUR_ADMIN_ID"
```

### 7. Dashboard APIs

#### `GET /api/dashboard/summary`

Access:
`viewer`, `analyst`, `admin`

Purpose:
Returns dashboard cards and recent finance activity.

Response contains:

- total income
- total expenses
- net balance
- total record count
- category totals
- recent activity

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/dashboard/summary ^
  -H "x-user-id: YOUR_USER_ID"
```

#### `GET /api/dashboard/trends/monthly`

Access:
`viewer`, `analyst`, `admin`

Purpose:
Returns month-wise grouped income and expense totals for charts.

Sample cURL:

```bash
curl http://127.0.0.1:5000/api/dashboard/trends/monthly ^
  -H "x-user-id: YOUR_USER_ID"
```

## Common Error Responses

### Missing auth header

```json
{
  "success": false,
  "message": "Please send x-user-id in request headers"
}
```

### Invalid user id

```json
{
  "success": false,
  "message": "x-user-id is not a valid user id"
}
```

### User not found

```json
{
  "success": false,
  "message": "User not found"
}
```

### Permission denied

```json
{
  "success": false,
  "message": "You do not have permission to do this action"
}
```

## Simple Demo Flow for HR

Use this order during explanation or demo:

1. Start the server
2. Show `GET /health`
3. Create the first admin using `POST /api/users/bootstrap-admin`
4. Copy the admin `_id`
5. Show `GET /api/auth/me` using `x-user-id`
6. Create another user with `POST /api/users`
7. Create a finance record with `POST /api/records`
8. Show filtered records with `GET /api/records`
9. Show dashboard summary
10. Show monthly trends

## Short HR Explanation

You can explain the project like this:

`This is a finance backend built using Node.js, Express.js, and MongoDB. It supports role based access control for admin, analyst, and viewer users. Admin can manage users and finance records, analyst can read records and insights, and viewer can access dashboard summary APIs. Authentication is simplified for demo purposes using an x-user-id header.`

## Future Improvements

- Add JWT authentication
- Add pagination
- Add Swagger or OpenAPI documentation
- Add search and sorting
- Add unit tests
- Add production level validations
