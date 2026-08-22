import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import api from "@/lib/axios";
import { 
  MapPin, 
  Calendar, 
  ArrowLeft, 
  Activity as ActivityIcon, 
  Wallet,
  Map,
  Compass
} from "lucide-react";

interface Activity {
  id: number;
  name: string;
  cost: number;
  StopActivity?: {
    scheduled_date: string | null;
    scheduled_time: string | null;
    custom_cost: number | null;
  };
}

interface City {
  id: number;
  name: string;
  country: string;
}

interface TripStop {
  id: number;
  stop_order: number;
  start_date: string;
  end_date: string;
  City: City | null;
  Activities: Activity[];
}

interface Trip {
  id: number;
  name: string;
  TripStops: TripStop[];
}

export default function ItineraryView() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get(`/trips/${tripId}`);
        setTrip(res.data ?? null);
      } catch (err) {
        console.error("Failed to load itinerary", err);
        setTrip(null);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [tripId]);

  const getActivityCost = (activity: Activity) =>
    activity.StopActivity?.custom_cost ?? activity.cost ?? 0;

  const totalExpense =
    trip?.TripStops.reduce(
      (sum, stop) =>
        sum + stop.Activities.reduce((s, a) => s + getActivityCost(a), 0),
      0,
    ) ?? 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center">
        <div className="flex flex-col items-center text-muted-foreground animate-pulse">
          <Compass className="h-10 w-10 mb-4 animate-spin-slow" />
          <p>Loading your adventure...</p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-muted flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Trip not found</h2>
        <p className="text-muted-foreground mb-6">This itinerary might have been deleted or doesn't exist.</p>
        <Button onClick={() => navigate("/dashboard")}>Return to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 text-white pt-8 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="ghost" 
            className="text-white/80 hover:text-white hover:bg-white/10 mb-6 -ml-4"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
          </Button>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{trip.name}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm">
            <span className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
              <Map className="h-4 w-4" /> 
              {trip.TripStops.length} {trip.TripStops.length === 1 ? 'Stop' : 'Stops'}
            </span>
            <span className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
              <Wallet className="h-4 w-4" /> 
              ₹{totalExpense.toLocaleString()} Estimated
            </span>
          </div>
        </div>
      </div>

      {/* Itinerary Timeline */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 space-y-6">
        {trip.TripStops.length === 0 ? (
          <Card className="shadow-sm border-dashed max-w-4xl mx-auto">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-1">Your canvas is blank</h3>
              <p className="text-sm text-muted-foreground">No stops have been added to this trip yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {trip.TripStops
              .sort((a, b) => a.stop_order - b.stop_order)
              .map((stop, index) => (
                <Card key={stop.id} className="overflow-hidden shadow-sm border-border hover:shadow-md transition-shadow">
                  {/* Stop Header */}
                  <div className="bg-slate-50/50 border-b border-border px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-r from-indigo-600 to-sky-600 text-white h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900 flex items-center flex-wrap gap-2">
                          {stop.City?.name ?? "Unnamed stop"}
                          {stop.City?.country && (
                            <span className="text-muted-foreground text-sm font-normal bg-slate-200/50 px-2 py-0.5 rounded-md">
                              {stop.City.country}
                            </span>
                          )}
                        </h2>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {stop.start_date} → {stop.end_date}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stop Activities */}
                  <CardContent className="p-6">
                    {stop.Activities.length === 0 ? (
                      <div className="text-center py-8 border border-dashed rounded-xl bg-slate-50/50">
                        <ActivityIcon className="h-8 w-8 mx-auto text-muted-foreground/40 mb-3" />
                        <p className="text-sm font-medium text-slate-700">No activities planned</p>
                        <p className="text-xs text-muted-foreground mt-1">Free time to explore!</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {stop.Activities.map((activity) => (
                          <div
                            key={activity.id}
                            className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="h-9 w-9 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                                <ActivityIcon className="h-4 w-4" />
                              </div>
                              <span className="font-medium text-slate-900">{activity.name}</span>
                            </div>
                            <div className="font-semibold text-sm text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                              ₹{getActivityCost(activity).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}