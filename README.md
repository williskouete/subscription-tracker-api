# 📦 Subscription Tracker API

A production-ready REST API for tracking subscriptions and sending automated renewal reminder emails. Built with Node.js, Express, MongoDB, and Upstash Workflow.

---

## 🚀 Features

- User authentication with JWT (sign up, sign in, sign out)
- Full CRUD operations for subscription management
- Automated email reminders at 7, 5, 2, and 1 day before renewal
- Password hashing with bcrypt
- Rate limiting and bot protection with Arcjet
- Background workflow scheduling with Upstash QStash
- Email delivery via Nodemailer (Gmail)
- Environment-based configuration (development / production)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas + Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| Email | Nodemailer + Gmail |
| Workflow / Scheduling | Upstash QStash |
| Security | Arcjet (rate limiting, bot detection) |
| Environment | dotenv |
| Dev Server | Nodemon |

---

## 📁 Project Structure

```
subscription-tracker-api/
│
├── config/
│   ├── env.js              # Loads and exports all environment variables
│   ├── nodemailer.js       # Gmail transporter setup
│   ├── arcjet.js           # Arcjet security configuration
│   ├── upstash.js          # Upstash workflow client
│   └── workflow.js         # Server URL for Upstash callbacks
│
├── controllers/
│   ├── auth.controler.js         # Sign up, sign in, sign out logic
│   ├── user.controler.js         # Get user(s) logic
│   ├── subscription.controler.js # Subscription CRUD + workflow trigger
│   └── workflow.controler.js     # Upstash reminder workflow
│
├── DATABASE/
│   └── mongodb.js          # MongoDB connection
│
├── middlewares/
│   ├── auth.middleware.js   # JWT verification (protect routes)
│   └── arcjet.middleware.js # Security middleware
│
├── models/
│   ├── user.model.js        # User schema
│   └── subscription.model.js # Subscription schema + auto renewalDate
│
├── routes/
│   ├── auth.routes.js        # /api/v1/auth
│   ├── user.routes.js        # /api/v1/users
│   ├── subscription.routes.js # /api/v1/subscriptions
│   └── workflow.routes.js    # /api/v1/subscription
│
├── utils/
│   ├── send-email.js         # sendReminderEmail function
│   └── email-template.js     # HTML email templates
│
├── .env.development.local    # Development environment variables
├── .env.production.local     # Production environment variables
├── app.js                    # Entry point
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account
- Gmail account with App Password enabled
- Upstash account (QStash)
- ngrok (for local Upstash webhook testing)

### Installation

```bash
# Clone the repository
git clone https://github.com/williskouete/subscription-tracker-api.git

# Navigate into the project
cd subscription-tracker-api

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.development.local` file in the root directory:

```env
# Server
PORT=5500
NODE_ENV=development

# Database
DB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?appName=Cluster0

# JWT
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=1d

# Arcjet
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development

# Upstash QStash
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=your_qstash_token

# Nodemailer
EMAIL_PASSWORD=your_gmail_app_password
```

> **Note:** Never commit your `.env` files to GitHub. They are already listed in `.gitignore`.

### Running the Server

```bash
# Development
npm run dev

# Production
npm start
```

---

## 📡 API Endpoints

### Auth — `/api/v1/auth`

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/sign-up` | Register a new user | No |
| POST | `/sign-in` | Login and receive JWT token | No |
| POST | `/sign-out` | Sign out | No |

### Users — `/api/v1/users`

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/` | Get all users | No |
| GET | `/:id` | Get a specific user | Yes |
| POST | `/` | Create a user | No |
| PUT | `/:id` | Update a user | No |
| DELETE | `/:id` | Delete a user | No |

### Subscriptions — `/api/v1/subscriptions`

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/` | Get all subscriptions (grouped by user) | Yes |
| GET | `/user/:id` | Get subscriptions for a specific user | Yes |
| POST | `/` | Create a subscription | Yes |
| PUT | `/:id` | Update a subscription | Yes |
| DELETE | `/:id` | Delete a subscription | Yes |

### Workflow — `/api/v1/subscription`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/reminder` | Upstash workflow callback endpoint |

---

## 🔐 Authentication

This API uses **JWT Bearer Token** authentication. After signing in, include the token in the `Authorization` header for protected routes:

```
Authorization: Bearer <your_token_here>
```

---

## 📧 Reminder Email Workflow

When a subscription is created, an Upstash workflow is triggered automatically. It sends reminder emails at:

- **7 days** before renewal
- **5 days** before renewal
- **2 days** before renewal
- **1 day** before renewal

The `renewalDate` is calculated automatically based on `startDate` and `frequency`. You do not need to provide it manually.

### Supported Frequencies

`daily` · `weekly` · `monthly` · `yearly`

---

## 📋 Subscription Schema

```json
{
  "name": "Netflix",
  "price": 12.99,
  "currency": "USD",
  "frequency": "monthly",
  "category": "entertainment",
  "paymentMethod": "Credit Card",
  "startDate": "2026-01-01T00:00:00.000Z"
}
```

### Supported Values

| Field | Options |
|---|---|
| `currency` | `USD`, `EUR`, `XAF` |
| `frequency` | `daily`, `weekly`, `monthly`, `yearly` |
| `category` | `sports`, `news`, `entertainment`, `lifestyle`, `technology`, `finance`, `politics`, `other` |
| `paymentMethod` | `Credit Card`, `Debit Card`, `PayPal`, `Bank Transfer`, `other` |

---

## 🔧 Local Development with ngrok

Upstash needs a public URL to call your local server. Use ngrok to expose your localhost:

```bash
# Install ngrok globally
npm install -g ngrok

# Expose your server
ngrok http --url=your-ngrok-domain.ngrok-free.app 5500
```

Update `config/workflow.js` with your ngrok URL:

```js
const SERVER_URL = "https://your-ngrok-domain.ngrok-free.app";
export default SERVER_URL;
```

---

## 🛡 Security

- Passwords are hashed using **bcryptjs** before storage
- JWT tokens expire after the duration set in `JWT_EXPIRES_IN`
- All sensitive routes are protected with the `authorize` middleware
- **Arcjet** provides rate limiting (5 requests per 10 seconds) and bot detection
- Environment variables are never exposed in the codebase

---

## 👤 Author

**Willis Kouete**
GitHub: [@williskouete](https://github.com/williskouete)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
