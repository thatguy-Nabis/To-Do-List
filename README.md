# MERN To-Do List

A beginner-friendly MERN stack to-do list application with:

- Node.js + Express backend
- MongoDB + Mongoose models
- React frontend built with Vite
- JWT-based signup/login
- User-specific tasks

## Project structure

```text
ToDoList/
  client/   React frontend
  server/   Express + MongoDB API
```

## Features

- Create, read, update, and delete tasks
- Toggle task status between `pending` and `completed`
- Signup and login
- Save tasks per user
- Clean, simple UI for beginners

## Backend schema

Each task includes:

```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "status": "pending | completed",
  "createdAt": "date"
}
```

Tasks are also linked to the authenticated user internally.

## Local setup

### 1. Create a MongoDB database

Use either:

- Local MongoDB
- MongoDB Atlas

### 2. Backend setup

```bash
cd server
npm install
```

Create a `server/.env` file using `server/.env.example` as a template.

Set these values in `server/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Run the backend:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd client
npm install
```

Create a `client/.env` file using `client/.env.example` as a template.

Set this in `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

Auth:

- `POST /auth/signup`
- `POST /auth/login`

Tasks:

- `POST /tasks`
- `GET /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

All task routes require a bearer token.

## Deployment

### Option 1: Render + MongoDB Atlas

1. Push the repo to GitHub.
2. Create a MongoDB Atlas cluster and copy the connection string.
3. Deploy the backend folder as a Render Web Service.
4. Add environment variables on Render:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL`
5. Deploy the frontend folder as a Render Static Site or on Vercel.
6. Set `VITE_API_URL` to your deployed backend URL.

### Option 2: Vercel frontend + Render backend

1. Deploy `client/` to Vercel.
2. Deploy `server/` to Render.
3. Use MongoDB Atlas for the database.
4. Set:
   - Frontend `VITE_API_URL=https://your-render-backend.onrender.com`
   - Backend `CLIENT_URL=https://your-vercel-frontend.vercel.app`

## Notes for beginners

- The backend uses JWT tokens for login sessions.
- The frontend stores the token in `localStorage` for simplicity.
- In production, an HTTP-only cookie approach is more secure, but JWT in local storage is easier to understand in a beginner project.
