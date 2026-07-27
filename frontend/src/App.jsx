import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Leads from './pages/Leads.jsx';
import AddLead from './pages/AddLead.jsx';
import EditLead from './pages/EditLead.jsx';
import Activity from './pages/Activity.jsx';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Authentication Path */}
          <Route path="/login" element={<Login />} />

          {/* Protected CRM Console Paths */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<Dashboard />} />
              
              {/* Leads routes */}
              <Route path="/leads" element={<Leads />} />
              <Route path="/leads/add" element={<AddLead />} />
              <Route path="/leads/edit/:id" element={<EditLead />} />
              
              {/* Activity Timeline route */}
              <Route path="/activity" element={<Activity />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
