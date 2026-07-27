# SurfSync CRM - Paired Development

SurfSync CRM is a modern, lightweight Customer Relationship Management (CRM) application. It features secure JWT authentication, responsive statistical dashboard metrics, lead management pipelines (CRUD, instant search, status filtering, offset pagination), AI-powered follow-up email & WhatsApp generation via Google Gemini, and automated activity timeline history tracking.

The application also features a responsive **Dark Mode** toggle.

---

## 1. Tech Stack

### Frontend
* **Core**: React.js (Vite configuration), JavaScript (ES Modules)
* **Styling**: Tailwind CSS (v3 class-based darkMode configs)
* **Navigation**: React Router DOM (v6 route protection mapping)
* **API Requests**: Axios client instances
* **Forms**: React Hook Form
* **Icons**: React Icons (lucide, feather grids)

### Backend
* **Core**: Node.js, Express.js
* **Database**: MongoDB (Mongoose Schema structures)
* **Authentication**: JSON Web Token (JWT) Bearer guards
* **Password Encryption**: bcryptjs hashing
* **Configuration**: dotenv, cors

---

## 2. Folder Structure

```
SurfSync_CRM/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # Database connection
│   │   ├── controllers/
│   │   │   ├── authController.js  # User login and registration
│   │   │   ├── dashboardController.js # Aggregated card statistics
│   │   │   ├── leadController.js   # Lead CRUD and pagination
│   │   │   └── activityController.js # Activity logging
│   │   ├── middleware/
│   │   │   └── authMiddleware.js  # JWT protector
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Lead.js
│   │   │   └── Activity.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   ├── leadRoutes.js
│   │   │   └── activityRoutes.js
│   │   └── app.js                 # Express app mounts
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ai/
│   │   │   │   ├── CopyButton.jsx
│   │   │   │   ├── FollowUpModal.jsx
│   │   │   │   └── MessageCard.jsx
│   │   │   ├── activity/
│   │   │   │   ├── ActivityIcon.jsx
│   │   │   │   ├── ActivityItem.jsx
│   │   │   │   ├── ActivityTimeline.jsx
│   │   │   │   └── EmptyTimeline.jsx
│   │   │   ├── DeleteConfirmation.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── LeadForm.jsx
│   │   │   ├── LeadModal.jsx
│   │   │   ├── LeadRow.jsx
│   │   │   ├── LeadTable.jsx
│   │   │   ├── Pagination.jsx      # Pagination component
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── StatusFilter.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx   # Theme session provider
│   │   ├── layouts/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Leads.jsx
│   │   │   ├── AddLead.jsx
│   │   │   ├── EditLead.jsx
│   │   │   ├── Activity.jsx
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── dashboardService.js
│   │   │   ├── leadService.js
│   │   │   └── activityService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── package.json
│   └── vite.config.js
├── .env.example
└── .gitignore
```

---

## 3. Installation Steps

### Prerequisites
* Node.js (v18+)
* MongoDB (installed and running locally on port `27017` or MongoDB Atlas URI)

### Setup Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to create your configuration file:
   ```bash
   cp .env.example .env
   ```
4. Update variables inside `.env` (refer to the **Environment Variables** section below).

### Setup Frontend
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## 4. Environment Variables

Create `.env` inside `/backend` with the following variables:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mini_crm
JWT_SECRET=change_this_to_a_secure_secret_key_in_production
JWT_EXPIRE=7d
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
```

---

## 5. Running the Application

### Launch Backend
From the `/backend` directory:
```bash
npm run dev
```
Starts development server on [http://localhost:5000](http://localhost:5000).

### Launch Frontend
From the `/frontend` directory:
```bash
npm run dev
```
Starts Vite developer view on [http://localhost:5173](http://localhost:5173).

---

## 6. API Reference

All requests require headers containing JWT tokens: `Authorization: Bearer <token>`.

### Authentication
* `POST /api/auth/register` - Create user profile
* `POST /api/auth/login` - Authenticate and return JWT token
* `GET /api/auth/me` - Resolve logged-in user profile

### Dashboard statistics
* `GET /api/dashboard` - Return counts (Total Leads, New, Follow-ups Today, Closed)

### Lead Management
* `POST /api/leads` - Add a new lead
* `GET /api/leads?page=1&limit=10&search=val&status=New` - Retrieve paginated leads listing
* `GET /api/leads/:id` - Fetch single lead detail card
* `PUT /api/leads/:id` - Update lead properties
* `DELETE /api/leads/:id` - Remove lead from system

### AI Generators
* `POST /api/ai/followup` - Generate Email & WhatsApp follow-ups

### Activity Timeline Logs
* `GET /api/activity` - Fetch chronological CRM events list

---

## 7. Deployment Instructions

### Production Build
1. Build the frontend distribution build:
   ```bash
   cd frontend
   npm run build
   ```
   Outputs static assets inside `/frontend/dist`.
2. Configure Express backend to serve frontend production build. Move built assets to the backend host environment or mount static file serving handlers in backend Express middleware configuration.
3. Deploy to PaaS servers (Render, Heroku) or self-hosted instances. Configure production environment variables (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`).
