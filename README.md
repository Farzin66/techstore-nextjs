# Tech Store — E-Commerce Platform

A responsive e-commerce application built with **Next.js, React, TypeScript, Tailwind CSS, and MongoDB**. Tech Store provides a modern shopping experience with product browsing, filtering, authentication, a persistent cart and wishlist, checkout, and an administrative dashboard.

---

## Live Demo

**Live Application:** [Tech Store](https://techstore-nextjs.onrender.com)

The application is deployed on Render and connected to MongoDB Atlas.

## Demo Accounts

You can use the following accounts to explore the application:

| Role | Email | Password |
|---|---|---|
| Admin | admin.demo@tech-store.test | AdminDemo2026! |
| User | user.demo@tech-store.test | UserDemo2026! |

The Admin account provides access to the administrative dashboard, while the User account demonstrates the regular customer experience.

---

## Screenshots

Screenshots of the application will be added here.

---

## Features

### Storefront & User Experience
- Responsive layouts for desktop, tablet, and mobile devices.
- Product catalog with search, category filtering, sorting, and pagination.
- Product detail pages with image galleries, specifications, descriptions, and reviews.
- Featured products, categories, and homepage sections.
- Custom loading, error, and not-found experiences.
- Smooth animations and scrolling interactions.

### Shopping Features
- Add products to the shopping cart and update quantities.
- Persistent cart and wishlist using Zustand and local storage.
- Stock-aware quantity handling.
- Wishlist management.
- Checkout with shipping information validation.
- Cash on Delivery order submission.

### Authentication & Access Control
- Credentials-based authentication with NextAuth.js.
- Password hashing and verification using bcrypt.
- Protected application routes.
- Role-based access checks for administrative areas.

### Dashboard
- Administrative interface for managing and viewing store data.
- Product, category, order, and user management sections.
- Protected dashboard routes.

**Note:** Some dashboard sections and interface elements are currently presentation-only. This includes parts of the settings and payment interfaces, as well as newsletter and other informational UI elements. They are included to demonstrate the interface and layout, not as fully operational services.

### SEO & Performance
- Page metadata configuration.
- Sitemap and robots.txt support.
- Structured data where configured.
- Next.js App Router and server-side rendering capabilities.
- Responsive images and loading optimizations.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16.2.0 |
| Language | TypeScript |
| UI Library | React 19.2.4 |
| Styling | Tailwind CSS 3.4 |
| State Management | Zustand 5.0.14 |
| Database | MongoDB |
| ODM | Mongoose 9.3.1 |
| Authentication | NextAuth.js 4.24.13 |
| Validation | Zod |
| Password Hashing | bcryptjs |
| Animations | Framer Motion, Lenis |
| Icons | Lucide React |

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) — a supported LTS version.
- npm (included with Node.js).
- [Docker](https://www.docker.com/) for running MongoDB locally, or access to an existing MongoDB instance.

### 1. Clone the repository

```bash
git clone https://github.com/Farzin66/techstore-nextjs.git
cd techstore-nextjs
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start MongoDB

You can run MongoDB locally with Docker:

```bash
docker run -d --name tech-store-mongo --restart unless-stopped -p 27017:27017 -v tech-store-mongo-data:/data/db mongo:7
```

The local MongoDB connection string is:

```env
mongodb://localhost:27017/tech-store
```

If the container already exists, start it with:

```bash
docker start tech-store-mongo
```

Alternatively, you can use a MongoDB Atlas cluster and its connection string.

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add the required environment variables:

```env
MONGODB_URI=mongodb://localhost:27017/tech-store
NEXTAUTH_SECRET=your_secure_secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Generate a secure authentication secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

If your environment uses additional services, configure their corresponding environment variables as required.

**Important:** Never commit `.env.local` or expose private API keys and credentials in the repository.

### 5. Run the development server

```bash
npm run dev
```

### 6. Open the application

Visit:

[http://localhost:3000](http://localhost:3000)

---

## Project Notes

- The application requires a reachable MongoDB database.
- The repository does not include private environment variables or database credentials.
- A fresh local database may require initial data before the product catalog can be populated.
- Do not run database seed or maintenance endpoints against an existing database unless you have reviewed their implementation and backed up your data.
- Some dashboard and payment-related interfaces are demonstrative and are not connected to complete production workflows.
- The demo accounts are shared for portfolio demonstration purposes.

---

## Future Improvements

Potential improvements for future versions include:

- Complete payment gateway