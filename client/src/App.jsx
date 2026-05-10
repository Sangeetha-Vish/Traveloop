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
import SharedItinerary from './pages/SharedItinerary';
import Budget from './pages/Budget';

// Separate component for routes logic
function AppContent() {
  const location = useLocation();

  // Define paths where the Header should be hidden
  // We include '/' because it is now our primary login entry point
  const authPaths = ['/login', '/register', '/'];
  const hideHeader = authPaths.includes(location.pathname);

  return (
    <>
      {/* Header only rendered if not on Auth pages */}
      {!hideHeader && <Header />}

      <Routes>
        {/* 1. Default Route: Now renders Login directly */}
        <Route path="/" element={<Login />} />

        {/* 2. Auth Pages */}
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Register />} />

        {/* 3. Protected App Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/landing"
          element={
            <ProtectedRoute>
              <Landing />
            </ProtectedRoute>
          }
        />

        <Route
          path="/plan-trip"
          element={
            <ProtectedRoute>
              <PlanTrip />
            </ProtectedRoute>
          }
        />

        <Route
          path="/itinerary/:id"
          element={
            <ProtectedRoute>
              <Itinerary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trip-summary/:id"
          element={
            <ProtectedRoute>
              <TripSummary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checklist"
          element={
            <ProtectedRoute>
              <Checklist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trip-notes"
          element={
            <ProtectedRoute>
              <TripNotes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/shared-itinerary"
          element={
            <ProtectedRoute>
              <SharedItinerary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/budget"
          element={
            <ProtectedRoute>
              <Budget />
            </ProtectedRoute>
          }
        />

        {/* 4. Catch-All: Redirects any unknown URL to dashboard */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </>
  );
}

// Main App Wrapper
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