import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import Login from "@/pages/Login"
import Signup from "@/pages/Signup"
import CreateTrip from "@/pages/createTrip"
import Dashboard from "@/pages/Dashboard"
import ItineraryBuilder from "@/pages/ItineraryBuilder"
import ItineraryView from "@/pages/ItineraryView"
import ActivitySearch from "@/pages/ActivitySearch"
import Profile from "@/pages/Profile"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth()
  return token ? <>{children}</> : <Navigate to="/login" replace />
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-trip"
        element={
          <ProtectedRoute>
            <CreateTrip />
          </ProtectedRoute>
        }
      />
      <Route
        path="/trips/:tripId/itinerary"
        element={
          <ProtectedRoute>
            <ItineraryBuilder />
          </ProtectedRoute>
        }
      />
      <Route
        path="/trips/:tripId/itinerary-view"
        element={
          <ProtectedRoute>
            <ItineraryView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <ActivitySearch />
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
    </Routes>
  )
}

export default App
