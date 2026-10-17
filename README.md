<p align="center">
  <img src="client/logo.png" alt="GetGo Logo" width="220" />
</p>

<h1 align="center">GetGo - Real-Time Public Transport Tracking & Smart Mobility</h1>

<p align="center">
  <strong>Intelligent live fleet tracking, route planning, and AI-powered transit assistance for modern city commuting.</strong>
</p>

<p align="center">
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-20.x%20%7C%2022.x-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" /></a>
  <a href="https://www.mongodb.com/"><img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" /></a>
  <a href="https://redis.io/"><img src="https://img.shields.io/badge/Redis-In--Memory%20Cache-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" /></a>
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker-Multi--Stage-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /></a>
  <a href="https://github.com/atul913/GetGo/actions/workflows/ci-cd.yml"><img src="https://img.shields.io/github/actions/workflow/status/atul913/GetGo/ci-cd.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white" alt="CI/CD" /></a>
</p>

---

## 📌 Overview

**GetGo** is a full-stack, real-time public transit tracking and intelligent navigation platform built specifically for urban transit networks (modeled on the Indore AICTSL bus system). GetGo bridges the gap between commuters and transit operators by providing continuous GPS bus tracking, intelligent multi-stop route planning, dynamic arrival predictions, and an integrated AI support agent with real-time transit tool calling.

Whether you are a daily commuter looking for the fastest route and nearest bus stop or a fleet driver broadcasting real-time location telemetry, GetGo delivers a seamless, low-latency, and responsive experience.

---

<p align="center">
  <img src="client/images/hero_transit.jpg" alt="GetGo Smart Transit Platform" width="850" />
</p>

---

## ✨ Key Features

### 🚍 Real-Time Bus & Fleet Tracking
- **Live GPS Telemetry:** Drivers broadcast coordinates, speed, heading, and timestamp via HTML5 Geolocation.
- **Ultra-Fast Redis Caching:** Ephemeral bus locations are cached in Redis with automatic TTL expiration to ensure live freshness, with automatic in-memory fallback.
- **Interactive Map Visualization:** Dynamic bus markers on Leaflet / Google Maps with smooth updates, vehicle status badges, and direction indicators.

### 🗺️ Commuter Portal & Smart Route Planner
- **Nearby Stops Discovery:** Instant geospatial query to locate stops closest to the user's current GPS position.
- **Multi-Route Journey Planning:** Find direct bus routes or intelligent transfers connecting source and destination stops.
- **Live Arrival Cards & ETAs:** Stop-by-stop live arrival views indicating incoming buses, estimated time of arrival, and real-time distance.
- **Modern Responsive Design:** Crafted with modern typography, glassmorphism UI elements, dark/light aesthetics, and fluid micro-animations.

### 👨‍✈️ Driver Dashboard
- **Trip Lifecycle Management:** One-click trip initiation, route selection, direction switching (Upward/Downward), and safe trip conclusion.
- **Automated Background Pings:** Zero-touch continuous position broadcasting at optimized intervals without draining device resources.

### 🤖 AI Transit Assistant & Customer Support
- **Function Calling & Tool Execution:** Powered by Groq / Llama 3 with native transit tool calling (`getNearestStops`, `searchStops`, `getRouteStops`, `planRoute`, `getLiveBuses`).
- **n8n Automation Integration:** Out-of-the-box webhook bridge to n8n AI agent workflows with secure tool authentication.
- **Conversation Memory:** Persistent multi-turn chat history saved in MongoDB.

### 🔐 Secure Authentication & User Profiles
- **Passwordless Phone OTP:** Seamless mobile login with SMS OTP verification via MessageCentral, plus a mock OTP mode (`1234`) for frictionless local development.
- **Role-Based Access Control (RBAC):** Strict JWT-authenticated endpoints differentiating commuter and driver privileges.
- **Cloudinary Avatar Uploads:** Instant profile picture uploads with cloud optimization and secure storage.

---

## 📸 Screenshots & Previews

<table align="center">
  <tr>
    <td align="center" width="50%">
      <strong>Commuter Live Tracking & Dashboard</strong><br/><br/>
      <img src="client/images/commuter_tracking.jpg" alt="Commuter Dashboard" width="400" />
    </td>
    <td align="center" width="50%">
      <strong>Driver Trip & Telemetry Portal</strong><br/><br/>
      <img src="client/images/driver_poster.jpg" alt="Driver Dashboard" width="400" />
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <strong>AI-Powered Transit Support Agent (GoBuddy)</strong><br/><br/>
      <img src="client/images/ai_gobuddy.jpg" alt="AI Transit Support" width="400" />
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer (HTML5, Vanilla JS, CSS)"]
        Commuter["Commuter App\n(commuter-dashboard.html)"]
        Driver["Driver App\n(driver-dashboard.html)"]
        Auth["Login & Auth\n(OTP / JWT)"]
    end

    subgraph Server ["Backend Core (Node.js & Express 5)"]
        APIGateway["Express API Gateway"]
        AuthCtrl["Auth & JWT Controller"]
        BusCtrl["Bus & Telemetry Controller"]
        RouteCtrl["Route Planning Controller"]
        SupportCtrl["Support & AI Agent Controller"]
    end

    subgraph Storage ["Databases & In-Memory"]
        MongoDB[("MongoDB / Atlas\nUsers, Stops, Routes, Chat History")]
        RedisCache[("Redis Cache\nLive Bus Locations & TTL Expiry")]
    end

    subgraph External ["External Services"]
        Groq["Groq / Llama 3 LLM"]
        n8n["n8n Workflow Webhooks"]
        Cloudinary["Cloudinary (Profile Avatars)"]
        SMS["MessageCentral SMS Gateway"]
    end

    Commuter -->|Search, Plan Routes, Live Map| APIGateway
    Driver -->|Broadcast GPS Coordinates| APIGateway
    Auth -->|Request & Verify OTP| APIGateway

    APIGateway --> AuthCtrl
    APIGateway --> BusCtrl
    APIGateway --> RouteCtrl
    APIGateway --> SupportCtrl

    AuthCtrl --> MongoDB
    AuthCtrl --> SMS
    AuthCtrl --> Cloudinary

    BusCtrl --> RedisCache
    BusCtrl --> MongoDB

    RouteCtrl --> MongoDB

    SupportCtrl --> Groq
    SupportCtrl --> n8n
    SupportCtrl --> MongoDB
```

---

## 🛠️ Technology Stack

| Domain | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | Vanilla JavaScript (ES6+), HTML5 Geolocation API, Leaflet / Google Maps API, Glassmorphism CSS |
| **Backend** | Node.js (v20+ / v22+), Express.js 5.x, Multer (multipart uploads), CORS, Dotenv |
| **Databases** | MongoDB (via Mongoose 9.x), Redis 7.x (ephemeral geospatial store) |
| **Security & Auth** | JSON Web Tokens (`jsonwebtoken`), Passwordless SMS OTP, Zod validation |
| **Artificial Intelligence** | Groq API (Llama 3), Tool & Function Calling, n8n Agent Webhooks, Model Context Protocol (`@modelcontextprotocol/sdk`) |
| **Cloud Services** | Cloudinary (Image management), MessageCentral (SMS Gateway) |
| **DevOps & Containers** | Docker (Multi-stage build), Docker Compose, GitHub Actions CI/CD |

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v20.x or higher)
- [npm](https://www.npmjs.com/) (v9.x or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas cluster)
- [Redis](https://redis.io/) *(Optional, fallback in-memory store included)*
- [Docker & Docker Compose](https://www.docker.com/) *(Optional, for containerized run)*

---

### Option 1: Running with Docker Compose (Recommended)

Run the entire application stack (Server, Client, MongoDB, and Redis) with a single command:

```bash
# Clone the repository
git clone https://github.com/atul913/GetGo.git
cd GetGo

# Start all services with Docker Compose
docker compose up --build
```

- App Server: `http://localhost:3000`
- Redis: `localhost:6379`
- MongoDB: `localhost:27017`

---

### Option 2: Local Manual Setup

#### 1. Clone & Install Dependencies

```bash
git clone https://github.com/atul913/GetGo.git
cd GetGo/server
npm install
```

#### 2. Configure Environment Variables

Create a `.env` file in the `server` directory (you can copy from `server/.env.example`):

```bash
cp .env.example .env
```

Edit your `server/.env` with your credentials:

```ini
PORT=3000
MONGODB_URI=mongodb://localhost:27017/getgo
JWT_SECRET=your_super_secret_jwt_key
MOCK_OTP=true

# Optional Redis
USE_REDIS=false
REDIS_URL=redis://localhost:6379

# Optional AI Assistant
GROQ_API_KEY=your_groq_api_key
```

> **Tip:** Setting `MOCK_OTP=true` enables local testing without sending real SMS. Any OTP input of `1234` will succeed!

#### 3. Seed Database with Stops & Routes

Populate your database with the Indore AICTSL transit dataset:

```bash
# Inside the server directory:
node scripts/seedStops.js
node scripts/seedRoutes.js
```

#### 4. Start the Application

```bash
# For development with nodemon hot-reload:
npm run dev

# Or for production:
npm start
```

Visit **`http://localhost:3000`** in your browser.

---

## ⚙️ Environment Configuration

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | HTTP server listening port | `3000` |
| `MONGODB_URI` | MongoDB connection connection URI | `mongodb://localhost:27017/getgo` |
| `JWT_SECRET` | Secret key used to sign authentication tokens | *Secret String* |
| `MOCK_OTP` | Bypass external SMS gateway for testing (`1234` OTP) | `true` |
| `USE_REDIS` | Enable Redis for real-time bus location cache | `false` |
| `REDIS_URL` | Connection URL for Redis instance | `redis://localhost:6379` |
| `TRIP_TTL_SECONDS` | Inactivity expiry time for live bus trips | `60` |
| `GROQ_API_KEY` | API Key for Groq AI assistant | *Groq Key* |
| `N8N_WEBHOOK_URL` | Webhook URL for external n8n AI agent workflows | *URL* |
| `SUPPORT_API_KEY` | Internal API key for securing n8n tool calling | *Secret Key* |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account cloud name | *Cloudinary Name* |
| `CLOUDINARY_API_KEY` | Cloudinary API Key | *API Key* |
| `CLOUDINARY_API_SECRET` | Cloudinary API Secret | *API Secret* |
| `MC_CUSTOMER_ID` | MessageCentral SMS Customer ID | *Customer ID* |
| `MC_AUTH_TOKEN` | MessageCentral Bearer Token | *Token* |

---

## 🔌 API Reference Overview

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/send-otp` — Request a 4-digit verification code.
- `POST /api/auth/verify-otp` — Verify OTP and receive JWT + user profile.
- `GET /api/auth/profile` — Fetch currently authenticated user profile.
- `PUT /api/auth/profile` — Update user profile details.
- `POST /api/auth/profile/image` — Upload avatar to Cloudinary.

### 🚍 Bus Telemetry & Fleet (`/api/bus`)
- `POST /api/bus/start` — Start a trip (Driver only).
- `POST /api/bus/location` — Broadcast updated GPS coordinates (Driver only).
- `POST /api/bus/end` — End an active trip (Driver only).
- `GET /api/bus/active` — List all active buses currently on the road.

### 📍 Stops & Stations (`/api/stops`)
- `GET /api/stops` — Retrieve all transit stops.
- `GET /api/stops/nearest?lat=&lng=&limit=` — Query stops nearest to coordinates.
- `GET /api/stops/search?q=` — Search stops by name or keyword.
- `GET /api/stops/:stopId/live-buses` — Get incoming buses approaching a stop.

### 🛣️ Routes (`/api/routes`)
- `GET /api/routes` — Retrieve all registered routes.
- `GET /api/routes/plan?sourceStopId=&destStopId=` — Compute direct or transfer journey routes.
- `GET /api/routes/:routeId/stops` — Fetch sequential stop list for a route.

### 💬 AI Customer Support & Tools (`/api/support`)
- `POST /api/support/message` — Send chat prompt to AI agent.
- `DELETE /api/support/history` — Clear active user conversation history.
- `GET /api/support/tools/*` — Tool execution endpoints (Secured by `SUPPORT_API_KEY`).

---

## 🧪 Testing & CI/CD

Run the test suite locally:

```bash
cd server
npm test
```

### GitHub Actions Workflow
The repository includes automated CI/CD (`.github/workflows/ci-cd.yml`):
- **Unit Tests:** Executes test suites automatically on every `push` and `pull_request` to `main` or `master`.
- **Docker Build Validation:** Validates the multi-stage production Docker image build via Docker Buildx.

---

## 📁 Project Directory Structure

```text
GetGo/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions CI/CD pipeline
├── client/                    # Frontend Application
│   ├── css/                   # Stylesheets & animations
│   ├── images/                # Banners, posters, and demo graphics
│   ├── resources/             # AICTSL transit stops & route CSV data
│   ├── commuter-dashboard.html# Commuter interactive map & tracking
│   ├── commuter-login.html    # Commuter OTP login interface
│   ├── driver-dashboard.html  # Driver live GPS broadcast portal
│   ├── driver-login.html      # Driver OTP login interface
│   ├── index.html             # Landing page
│   └── logo.png               # Project branding
├── server/                    # Node.js / Express Backend
│   ├── controllers/           # Request handlers (auth, bus, route, support)
│   ├── middleware/            # JWT authentication & role authorization
│   ├── models/                # Mongoose schemas (User, Bus, Route, Stop)
│   ├── routes/                # Express API route declarations
│   ├── scripts/               # Database seed scripts (stops & routes)
│   ├── services/              # Business logic (AI, Redis, OTP, Cloudinary)
│   ├── tests/                 # Unit & integration tests
│   ├── .env.example           # Environment template
│   ├── package.json           # Node dependencies & npm scripts
│   └── server.js              # Application entry point
├── Dockerfile                 # Multi-stage Docker build configuration
├── docker-compose.yml         # Container orchestration (App, Mongo, Redis)
└── README.md                  # Project documentation
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. **Fork** the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a **Pull Request**.

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">
  Made with ❤️ for smart, accessible, and connected urban transit.
</p>
