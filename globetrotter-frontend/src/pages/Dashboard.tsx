import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

interface Trip {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
  status: "ongoing" | "upcoming" | "completed";
}

export default function Dashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await api.get("/trips");
        setTrips(res.data?.data ?? []);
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

  const buckets: Record<Trip["status"], Trip[]> = {
    ongoing: trips.filter((t) => t.status === "ongoing"),
    upcoming: trips.filter((t) => t.status === "upcoming"),
    completed: trips.filter((t) => t.status === "completed"),
  };

  const renderBucket = (title: string, list: Trip[]) => (
    <div className="mb-6">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      {list.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nothing here yet.</p>
      ) : (
        <div className="space-y-2">
          {list.map((trip) => (
            <Card key={trip.id}>
              <CardContent className="py-3">
                <p className="font-medium">{trip.name}</p>
                <p className="text-sm text-muted-foreground">
                  {trip.start_date} → {trip.end_date}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-muted p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Trips</h1>
        <div className="flex gap-2">
          <Button onClick={() => navigate("/create-trip")}>
            Plan New Trip
          </Button>
          <Button variant="outline" onClick={() => navigate("/profile")}>
            Profile
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {loading ? (
        <p>Loading trips...</p>
      ) : (
        <div className="max-w-2xl">
          {renderBucket("Ongoing", buckets.ongoing)}
          {renderBucket("Upcoming", buckets.upcoming)}
          {renderBucket("Completed", buckets.completed)}
        </div>
      )}
    </div>
  );
}
