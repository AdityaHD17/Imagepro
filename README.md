# ImagePro

AI image generation web app with authentication and credit-based usage.

## Overview

ImagePro is a full-stack MERN-style project with:
- React + Vite frontend
- Express + MongoDB backend
- JWT authentication
- Credit balance tracking per user
- Text-to-image generation using Clipdrop API

## Tech Stack

- Frontend: React, Vite, React Router, Axios, Framer Motion, React Toastify, Tailwind CSS
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Axios
- Image API: Clipdrop Text-to-Image

## Project Structure

```text
imagepro/
  client/   # React app
  server/   # Express API
```

## Prerequisites

- Node.js 18+
- npm
- MongoDB Atlas (or local MongoDB)
- Clipdrop API key

## Environment Variables

Create these files before running:

### 1) server/.env

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIPDROP_API=your_clipdrop_api_key
```

### 2) client/.env

```env
VITE_BACKEND_URL=http://localhost:4000
```

## Installation

From the root folder:

```bash
npm install
npm --prefix client install
npm --prefix server install
```

## Run Locally

### Start backend

```bash
cd server
npm run dev
```

Backend runs at: http://localhost:4000

### Start frontend

In a second terminal:

```bash
cd client
npm run dev
```

Frontend runs at: http://localhost:5173

## API Endpoints

### User
- `POST /api/user/register`
- `POST /api/user/login`
- `GET /api/user/credits` (requires `token` header)

### Image
- `POST /api/image/generate-image` (requires `token` header)

Request body:

```json
{
  "prompt": "A futuristic city at sunset"
}
```

Success response includes:
- `resultImage` (base64 data URL)
- `creditBalance`

## Root Scripts

From project root:

```bash
npm run dev     # runs client dev server
npm run build   # builds client
npm run preview # previews client build
npm run lint    # lints client
```

## Common Troubleshooting

- `connect ECONNREFUSED 127.0.0.1:4000`
  - Backend is not running on port 4000.
- `jwt malformed`
  - Use a valid token from login response.
  - Send token without extra quotes in request headers.
- `No Credit Balance`
  - User credits are depleted.

## License

MIT (or update this section with your preferred license).
