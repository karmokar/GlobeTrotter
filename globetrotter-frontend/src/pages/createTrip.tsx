import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import { MapPin, Calendar, FileText, Compass } from "lucide-react";

const suggestions = [
  {
    name: "Paris, France",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=70",
    desc: "The City of Light — iconic landmarks, world-class museums, and café culture along the Seine.",
  },
  {
    name: "Kyoto, Japan",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=70",
    desc: "Ancient temples, serene gardens, and traditional streets steeped in centuries of history.",
  },
  {
    name: "Santorini, Greece",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=70",
    desc: "Whitewashed cliffside villages, volcanic beaches, and some of the best sunsets in the world.",
  },
  {
    name: "Bali, Indonesia",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=70",
    desc: "Lush rice terraces, sacred temples, and world-renowned beaches for every kind of traveler.",
  },
  {
    name: "New York, USA",
    img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=70",
    desc: "The city that never sleeps — Broadway lights, iconic skyline, and endless energy.",
  },
  {
    name: "Rome, Italy",
    img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=70",
    desc: "Walk through millennia of history — the Colosseum, Vatican, and unbeatable Italian cuisine.",
  },
  {
    name: "Dubai, UAE",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=70",
    desc: "Futuristic skyscrapers, desert adventures, and luxury shopping in the heart of the Gulf.",
  },
  {
    name: "Cape Town, South Africa",
    img: "https://images.unsplash.com/photo-1580060839134-75a50c67e9a8?w=600&q=70",
    desc: "Table Mountain, wine country, and dramatic coastline where two oceans meet.",
  },
];

export default function CreateTrip() {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (new Date(endDate) < new Date(startDate)) {
      setError("End date can't be before start date");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/trips", {
        name,
        start_date: startDate,
        end_date: endDate,
        description,
      });
      const tripId = res.data.data.id;
      navigate(`/trips/${tripId}/itinerary`);
    } catch (err) {
      setError("Failed to create trip. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-6">
        <Card className="overflow-hidden py-0 gap-0">
          {/* Gradient header */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 px-6 py-6 text-white">
            <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
              <Compass className="h-4 w-4" />
              New itinerary
            </div>
            <h1 className="text-2xl font-bold">Plan a New Trip</h1>
            <p className="text-sm text-white/80 mt-1">
              Tell us the basics — you can add cities and activities next
            </p>
          </div>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  Trip Name
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Europe Summer Trip"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    Start Date
                  </label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    End Date
                  </label>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                  Description
                </label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Optional notes about this trip"
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white"
                >
                  {loading ? "Creating..." : "Save & Continue"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Suggestions — auto-scrolling carousel */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Suggestions for Places to Visit
          </h2>
          <div
            className="overflow-hidden group"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 1%, black 98%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 1%, black 98%, transparent)",
            }}
          >
            <div className="flex gap-6 w-max animate-marquee group-hover:[animation-play-state:paused]">
              {[...suggestions, ...suggestions].map((s, i) => (
                <Card
                  key={`${s.name}-${i}`}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow py-0 gap-0 w-64 shrink-0"
                  onClick={() => setName((prev) => prev || s.name)}
                >
                  <div
                    className="h-40 bg-cover bg-center"
                    style={{ backgroundImage: `url(${s.img})` }}
                  />
                  <CardContent className="p-4">
                    <p className="font-bold text-base mb-1.5">{s.name}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {s.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}