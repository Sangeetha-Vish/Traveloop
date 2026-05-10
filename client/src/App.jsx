import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Itinerary from './pages/Itinerary';
import Landing from './pages/Landing';
import PlanTrip from './pages/PlanTrip';
import TripSummary from './pages/TripSummary';
import Profile from './pages/Profile';
import Checklist from './pages/Checklist';
import TripNotes from './pages/TripNotes';


// Separate component for routes
function AppContent() {
  const location = useLocation();

  // Hide header on login/register pages
  const hideHeader =
    location.pathname === '/login' ||
    location.pathname === '/register';

  return (
    <>
      {/* Header only inside app pages */}
      {!hideHeader && <Header />}

      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Plan Trip */}
        <Route
          path="/plan-trip"
          element={
            <ProtectedRoute>
              <PlanTrip />
            </ProtectedRoute>
          }
        />

        {/* Itinerary */}
        <Route
          path="/itinerary/:id"
          element={
            <ProtectedRoute>
              <Itinerary />
            </ProtectedRoute>
          }
        />

        {/* Trip Summary */}
        <Route
          path="/trip-summary/:id"
          element={
            <ProtectedRoute>
              <TripSummary />
            </ProtectedRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Checklist */}
        <Route
          path="/checklist"
          element={
            <ProtectedRoute>
              <Checklist />
            </ProtectedRoute>
          }
        />

        {/* Trip Notes */}
        <Route
          path="/trip-notes"
          element={
            <ProtectedRoute>
              <TripNotes />
            </ProtectedRoute>
          }
        />

        {/* Landing Page */}
        <Route
          path="/landing"
          element={<Landing />}
        />

        {/* Catch All */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </>
  );
}


// Main App
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;