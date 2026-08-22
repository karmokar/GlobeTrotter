import { Routes, Route, Navigate } from "react-router-dom"
import Login from "@/pages/Login"
import Signup from "@/pages/Signup"
import CreateTrip from "@/pages/createTrip"
import Dashboard from "@/pages/Dashboard"
import ItineraryBuilder from "@/pages/ItineraryBuilder"
import ItineraryView from "@/pages/ItineraryView"
import ActivitySearch from "@/pages/ActivitySearch"
import Profile from "@/pages/Profile"

// TEMP: ProtectedRoute disabled for UI testing — re-enable before final submission
// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   const { token } = useAuth()
//   return token ? <>{children}</> : <Navigate to="/login" replace />
// }

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create-trip" element={<CreateTrip />} />
      <Route path="/trips/:tripId/itinerary" element={<ItineraryBuilder />} />
      <Route path="/trips/:tripId/itinerary-view" element={<ItineraryView />} />
      <Route path="/search" element={<ActivitySearch />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default App