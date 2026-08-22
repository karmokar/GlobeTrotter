import { useEffect, useState } from "react";
import { useParams, useSubmit } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";

interface Activity {
  id: number;
  name: string;
  expense: number;
}

interface Day {
  day_number: number;
  activites: Activity[];
}

export default function ItineraryView() {
  const { tripID } = useParams();
  const [days, setDays] = useState<Day[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItinary = async () => {
      try {
        const res = await api.get(`/trips/${tripID}/itinerary`);
        setDays(res.data.data);
      } catch (err) {
        console.error("Failed to load itinerary", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItinary();
  }, [tripID]);

  const totalExpense = days.reduce(
    (sum, day) => sum + day.activites.reduce((s, a) => s + a.expense, 0),
    0,
  );

  if (loading) return <p className="p-6">Loading itinerary...</p>;

  return (
    <div className="min-h-screen bg-muted p-6">
      <div className="flex justify-between items-center mb-4 max-w-2xl">
        <h1 className="text-2xl font-bold">Itinerary for Trip</h1>
        <p className="text-lg font-semibold">Total: ₹{totalExpense}</p>
      </div>

      <div className="space-y-4 max-w-2xl">
        {days.map((day) => (
          <Card key={day.day_number}>
            <CardHeader>
              <CardTitle className="text-base">Day {day.day_number}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {day.activites.map((activity) => (
                <div
                  key={activity.id}
                  className="flex justify-between border rounded px-3 py-2"
                >
                  <span>{activity.name}</span>
                  <span className="text-muted-foreground">
                    ₹{activity.expense}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
