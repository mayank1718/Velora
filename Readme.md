# Velora – MERN E-Commerce Platform

Velora is a full-stack e-commerce application built using the MERN stack. It provides separate experiences for buyers and sellers, secure authentication, product management, and online payments.

## Live Demo

- **Frontend:** https://velora-1-owde.onrender.com
- **Backend:** https://velora-hbpj.onrender.com

## Screenshots

### 1. Home Page
![Velora Home Page](./screenshots/home.png)

### 2. Authentication
![Velora Authentication](./screenshots/authentication.png)

### 3. Product Listing
![Velora Products]
<img href="./screenshots/products.png"></img>

### 4. Buyer Dashboard
![Velora Buyer Dashboard](./screenshots/buyer-dashboard.png)

### 5. Seller Dashboard
![Velora Seller Dashboard](./screenshots/seller-dashboard.png)

## Features

- User registration and login
- Google OAuth authentication
- JWT-based authentication using HTTP-only cookies
- Role-based access for buyers and sellers
- Product management
- Buyer and seller dashboards
- ImageKit integration for image storage
- Razorpay payment integration
- MongoDB database integration
- Redis-based token blacklist
- Protected API routes

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- React Router
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Passport.js
- Redis

### Third-Party Services
- Google OAuth 2.0
- Razorpay
- ImageKit
- MongoDB Atlas
- Render

## Project Structure

```text
Velora/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── validators/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   ├── components/
│   │   └── main.jsx
│   └── package.json
│
└── screenshots/
```

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/mayank1718/Velora.git
cd Velora
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=3000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

REDIS_HOST=your_redis_host
REDIS_PORT=your_redis_port
REDIS_PASSWORD=your_redis_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET_KEY=your_razorpay_secret_key

CLIENT_URL=http://localhost:5173
BACKEND_URL=http://localhost:3000
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env` file inside the Frontend folder:

```env
VITE_API_URL=http://localhost:3000
```

Start frontend:

```bash
npm run dev
```

## Deployment

Velora is deployed using Render:

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

Production environment variables must be configured in Render. Never commit `.env` files or expose private API keys.

## Authentication Flow

1. Users register or log in.
2. Passwords are hashed using bcrypt.
3. JWT is generated after successful authentication.
4. JWT is stored in an HTTP-only cookie.
5. Protected routes validate the token.
6. Logout invalidates the token using Redis.

## Author

**Mayank Mishra**

GitHub: [@mayank1718](https://github.com/mayank1718)

---

If you find this project useful, consider giving the repository a star!