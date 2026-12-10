This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




# Next.js Authentication System

A full-stack authentication application built using Next.js, TypeScript, MongoDB, JWT, and bcrypt.

## Features

- User Registration (Signup)
- User Login (Signin)
- Password Hashing using bcrypt
- JWT-based Authentication
- HTTP-only Cookie Authentication
- Protected Routes using Next.js Proxy
- User Profile Page
- Get Logged-in User Details
- User Logout
- MongoDB Database Integration

## Tech Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios

**Backend**
- Next.js API Routes
- Node.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

## Project Structure

```text
src/
├── Config/
│   └── DBconfig.ts
│
├── Helpers/
│   └── verifyJwt.ts
│
├── Models/
│   └── userModel.ts
│
├── app/
│   ├── api/
│   │   └── user/
│   │       ├── getme/
│   │       │   └── route.ts
│   │       ├── logout/
│   │       │   └── route.ts
│   │       ├── signin/
│   │       │   └── route.ts
│   │       └── signup/
│   │           └── route.ts
│   │
│   ├── frontend/
│   │   ├── signin/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   │
│   ├── profile/
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
└── proxy.ts
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd my-app
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
MONGO_CONNECTION_URL=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
```

Never commit your actual `.env` file or expose your secrets.

## Run the Project

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Application Routes

| Route | Description |
|---|---|
| `/frontend/signup` | User registration |
| `/frontend/signin` | User login |
| `/profile` | Protected user profile |
| `/profile/[id]` | User details page |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/signup` | Register a user |
| POST | `/api/user/signin` | Login a user |
| GET | `/api/user/getme` | Get logged-in user details |
| GET | `/api/user/logout` | Logout user |

## Authentication Flow

1. User registers with username, email, and password.
2. Password is hashed using bcrypt.
3. User logs in with email and password.
4. Server verifies credentials.
5. JWT is generated and stored in an HTTP-only cookie.
6. Next.js Proxy verifies authentication for protected pages.
7. Logged-in users can access their profile and personal details.
8. Logout clears the authentication cookie.

## Security

- Passwords are stored as bcrypt hashes.
- JWT is stored in an HTTP-only cookie.
- Protected routes require valid authentication.
- User details are fetched using the authenticated user's JWT identity.
- Environment variables are excluded from Git.

## Author

Kuljeet Chaudhary

GitHub: https://github.com/Kuljeetchaudhary
