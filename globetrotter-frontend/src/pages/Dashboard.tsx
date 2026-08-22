import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
import { Compass, Search, Plus, LogOut, User, Calendar } from "lucide-react";

interface Trip {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
}

export default function Dashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await api.get("/trips");
        setTrips(res.data ?? []);
      } catch (err) {
        console.error("Failed to load trips", err);
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getStatus = (trip: Trip): "ongoing" | "upcoming" | "completed" => {
    const today = new Date();
    const start = new Date(trip.start_date);
    const end = new Date(trip.end_date);
    if (today < start) return "upcoming";
    if (today > end) return "completed";
    return "ongoing";
  };

  const filtered = trips.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()),
  );

  const buckets: Record<"ongoing" | "upcoming" | "completed", Trip[]> = {
    ongoing: filtered.filter((t) => getStatus(t) === "ongoing"),
    upcoming: filtered.filter((t) => getStatus(t) === "upcoming"),
    completed: filtered.filter((t) => getStatus(t) === "completed"),
  };

  const renderBucket = (title: string, list: Trip[]) => (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
          {list.length}
        </span>
      </div>
      {list.length === 0 ? (
        <p className="text-sm text-muted-foreground border border-dashed rounded-lg p-4">
          Nothing here yet.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {list.map((trip) => (
            <Card
              key={trip.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate(`/trips/${trip.id}/itinerary-view`)}
            >
              <CardContent className="py-4">
                <p className="font-medium mb-1">{trip.name}</p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {trip.start_date} → {trip.end_date}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Top nav */}
      <div className="bg-background border-b border-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <Compass className="h-5 w-5 text-sky-700" />
            GlobeTrotter
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/profile")}
            >
              <User className="h-4 w-4 mr-1.5" /> Profile
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-1.5" /> Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="relative bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 800 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0,150 C200,80 300,180 500,90 C650,30 700,100 800,40"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="6 8"
            fill="none"
          />
          <path d="M14,0 L-8,-7 L-3,0 L-8,7 Z" fill="white">
            <animateMotion
              dur="12s"
              repeatCount="indefinite"
              rotate="auto"
              path="M0,150 C200,80 300,180 500,90 C650,30 700,100 800,40"
            />
          </path>
        </svg>
        <div className="relative max-w-5xl mx-auto px-6 py-12 text-white">
          <h1 className="text-3xl font-bold mb-2">Where to next?</h1>
          <p className="text-white/80 mb-6 max-w-md">
            Manage your trips, track budgets, and plan every stop of your
            journey.
          </p>
          <Button
            onClick={() => navigate("/create-trip")}
            className="bg-white text-slate-900 hover:bg-white/90"
          >
            <Plus className="h-4 w-4 mr-1.5" /> Plan New Trip
          </Button>
        </div>
      </div>

      {/* Search + filter bar */}
      <div className="max-w-5xl mx-auto px-6 -mt-5 relative z-10">
        <div className="bg-background border border-border rounded-xl shadow-sm p-3 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search your trips..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="sm">
            Sort by
          </Button>
        </div>
      </div>

      {/* Trip buckets */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {loading ? (
          <p className="text-muted-foreground">Loading trips...</p>
        ) : trips.length === 0 ? (
          <div className="text-center py-16 border border-dashed rounded-xl">
            <Compass className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <p className="font-medium mb-1">No trips yet</p>
            <p className="text-sm text-muted-foreground mb-4">
              Start planning your first adventure
            </p>
          </div>
        ) : (
          <>
            {renderBucket("Ongoing", buckets.ongoing)}
            {renderBucket("Upcoming", buckets.upcoming)}
            {renderBucket("Completed", buckets.completed)}
          </>
        )}
      </div>
    </div>
  );
}