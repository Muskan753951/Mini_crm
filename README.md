# SurfSync CRM - Full Stack Developer Interview Assignment

A modern, responsive, and production-ready Mini CRM application built for the **SurfSync Infotech Full Stack Developer Interview Assignment**.

---

## 🌟 Quick Start Credentials (Atlas Database Seeded)
To make evaluation quick and seamless for the reviewers, the MongoDB Atlas database is already seeded with a default user. You can log in directly using the following credentials without needing to perform manual signup calls:
* **Email**: `admin@crm.com`
* **Password**: `Password123`

---

## 🛠️ Tech Stack (Full Implementation)

### Frontend (Vite Monorepo Structure)
* **Core Framework**: React.js (Vite, JavaScript ES Modules)
* **Styling**: Vanilla CSS with Tailwind CSS v3 (using class-based dark mode configurations)
* **Routing**: React Router DOM (protected router guards mapping)
* **API Handlers**: Axios client wrappers
* **Form & Validation**: React Hook Form (with email regex pattern match, phone checks)
* **Charts**: Recharts (dynamic leads analytics visual bar chart)
* **Icons**: React Icons (feather, grid grids)

### Backend (Node/Express Server)
* **Core Framework**: Node.js & Express.js
* **Database**: MongoDB Atlas via Mongoose ODM Schema configurations
* **Security & Tokens**: JSON Web Token (JWT) Bearer tokens (7-day expiry)
* **Password Security**: bcryptjs (secure salt hashing before storage)
* **Configuration**: dotenv (environment separation), cors (CORS configurations)

---

## 📂 Project Directory Layout

```
Mini_crm/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection using Mongoose
│   │   ├── controllers/
│   │   │   ├── authController.js     # User registration and secure login
│   │   │   ├── dashboardController.js# Card statistics & weekly chart counts
│   │   │   ├── leadController.js      # Leads CRUD, search, filter and pagination
│   │   │   └── activityController.js  # Chronological timeline log handlers
│   │   ├── middleware/
│   │   │   └── authMiddleware.js     # JWT Bearer token validator middleware
│   │   ├── models/
│   │   │   ├── User.js               # Mongoose User model with pre-save encryption
│   │   │   ├── Lead.js               # Mongoose Lead model with creator relations
│   │   │   └── Activity.js           # Mongoose Activity timeline event logger
│   │   ├── routes/
│   │   │   ├── authRoutes.js         # Map /api/auth routes
│   │   │   ├── dashboardRoutes.js    # Map /api/dashboard routes
│   │   │   ├── leadRoutes.js         # Map /api/leads routes
│   │   │   └── activityRoutes.js     # Map /api/activity routes
│   │   └── app.js                    # Express app routes mounting configurations
│   ├── .env
│   ├── .env.example                  # Environment template config
│   ├── package.json                  # Backend dependencies scripts
│   └── server.js                     # Backend application entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ai/
│   │   │   │   ├── CopyButton.jsx    # Copy follow-up message to clipboard
│   │   │   │   ├── FollowUpModal.jsx # Follow-up template viewer modal
│   │   │   │   └── MessageCard.jsx   # Editable generated message panel
│   │   │   ├── activity/
│   │   │   │   ├── ActivityIcon.jsx  # Context-based icon indicators
│   │   │   │   ├── ActivityItem.jsx  # Renders single timeline card logs
│   │   │   │   ├── ActivityTimeline.jsx # Wraps activity list
│   │   │   │   └── EmptyTimeline.jsx # Empty state feed graphic
│   │   │   ├── dashboard/
│   │   │   │   ├── LeadStatusBadge.jsx # [NEW] Reusable color status badge
│   │   │   │   ├── DashboardSkeleton.jsx # [NEW] Loading pulse skeletons
│   │   │   │   ├── WeeklyLeadsChart.jsx  # [NEW] Recharts weekly analytics
│   │   │   │   └── RecentLeads.jsx       # [NEW] Displays latest 5 leads
│   │   │   ├── DeleteConfirmation.jsx# Confirm delete overlay
│   │   │   ├── EmptyState.jsx        # Table listing empty fallback
│   │   │   ├── LeadForm.jsx          # Add/Edit lead details modal form
│   │   │   ├── LeadModal.jsx         # CRUD Lead Form wrapper modal
│   │   │   ├── LeadRow.jsx           # Single table listing record row
│   │   │   ├── LeadTable.jsx         # Table view layout
│   │   │   ├── Pagination.jsx        # Pagination controller
│   │   │   ├── ProtectedRoute.jsx    # Secure session guard
│   │   │   ├── SearchBar.jsx         # Leads search term bar
│   │   │   └── StatusFilter.jsx      # Leads status selector dropdown
│   │   ├── context/
│   │   │   ├── AuthContext.jsx       # User auth session states
│   │   │   └── ThemeContext.jsx      # Light/Dark mode state managers
│   │   ├── layouts/
│   │   │   ├── DashboardLayout.jsx   # Main view layout frame
│   │   │   ├── Header.jsx            # Top bar titles & Theme Toggles
│   │   │   └── Sidebar.jsx           # Sidebar menu navigation links
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx         # Dynamic analytics overview
│   │   │   ├── Leads.jsx             # Lead CRUD controls page
│   │   │   ├── Activity.jsx          # Timeline activity history
│   │   │   └── Login.jsx             # Auth login page
│   │   ├── services/                 # Axios backend API client callers
│   │   │   ├── authService.js
│   │   │   ├── dashboardService.js
│   │   │   ├── leadService.js
│   │   │   └── activityService.js
│   │   ├── App.jsx
│   │   ├── index.css                 # Global colors & transitions definitions
│   │   └── main.jsx                  # React DOM rendering entry point
│   ├── tailwind.config.js            # Tailwind compiler dark configurations
│   ├── package.json                  # Frontend scripts
│   └── vite.config.js                # Vite build setups
├── .env.example                      # Root configuration template
└── .gitignore                        # Global Git ignore paths
```

---

## ⚡ Setup & Installation Guide

### Prerequisites
* Node.js (v18+)
* MongoDB Atlas Cluster or local MongoDB Server running on `27017`

### Setup Backend Node Server
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your local environment configuration file:
   ```bash
   cp .env.example .env
   ```
4. Open the newly created `.env` file and set your environment variables (see **Environment Configuration** below).

### Setup Frontend React App
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## 🔑 Environment Configuration

Create a `.env` file inside the `/backend` folder with the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_uri_here
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

---

## 🚀 Running the CRM Locally

### 1. Launch Backend Server
From the `/backend` directory, run:
```bash
npm run dev
```
Starts development server on [http://localhost:5000](http://localhost:5000) (Automatically connects to MongoDB Atlas and listens for requests).

### 2. Launch Frontend Dev Server
From the `/frontend` directory, run:
```bash
npm run dev
```
Starts the Vite dev server on [http://localhost:5173](http://localhost:5173). Open this link in your browser to interact with the CRM.

---

## 💡 Key Implementations

### AI follow-up API Fail-Safe Fallback
If the Google Gemini API key gets rate-limited (status code `429 Too Many Requests` or `503 Service Unavailable`), the backend uses a programmatic fallback mechanism. It catches the API error and automatically returns structured, premium-grade Email and WhatsApp message templates using the client's information. This guarantees that follow-ups generate instantly without UI error popups or crashes.

### Chronological Activity Timeline
Actions are automatically logged behind the scenes whenever a user:
* Creates a new Lead
* Updates a Lead's details
* Modifies a Lead's Status
* Deletes a Lead
* Generates an AI Follow-up Message

These logs are fetched sorted by date, displaying details and customized activity badges in the Activity panel.

---

## 📡 API Endpoints

All requests require headers containing JWT tokens: `Authorization: Bearer <token>`.

### Authentication
* `POST /api/auth/register` - Create a new user profile
* `POST /api/auth/login` - Authenticate user credentials and return JWT session token
* `GET /api/auth/me` - Fetch authenticated user profile

### Dashboard statistics
* `GET /api/dashboard` - Return numerical statistics (Total, New, Follow-ups Today, Closed)
* `GET /api/dashboard/weekly-leads` - Return 7-day leads count list for Recharts bar visualizer

### Lead Management
* `POST /api/leads` - Add a new lead to the CRM
* `GET /api/leads?page=1&limit=10&search=val&status=New` - Retrieve paginated leads list
* `GET /api/leads/recent` - Retrieve latest 5 lead records sorted by creation date
* `GET /api/leads/:id` - Fetch single lead detail card
* `PUT /api/leads/:id` - Update lead properties
* `DELETE /api/leads/:id` - Remove lead from database

### AI Follow-up
* `POST /api/ai/followup` - Call Gemini API (or local fail-safe) to generate pitches

### Activity Timeline Logs
* `GET /api/activity` - Fetch chronological log timeline items
