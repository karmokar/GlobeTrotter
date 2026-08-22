import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/axios";
import {
  Compass,
  MapPin,
  Calendar,
  Wallet,
  Trash2,
  Plus,
} from "lucide-react";

interface Section {
  id: string;
  info: string;
  startDate: string;
  endDate: string;
  budget: string;
}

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

export default function ItineraryBuilder() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [sections, setSections] = useState<Section[]>([
    { id: crypto.randomUUID(), info: "", startDate: "", endDate: "", budget: "" },
  ]);
  const [saving, setSaving] = useState(false);

  const addSection = () => {
    setSections([
      ...sections,
      { id: crypto.randomUUID(), info: "", startDate: "", endDate: "", budget: "" },
    ]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, field: keyof Section, value: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  // Auto-fill suggestion logic
  const handleSuggestionClick = (name: string) => {
    setSections((prev) => {
      const last = prev[prev.length - 1];
      if (!last.info) {
        // Fill the current empty section
        return prev.map((s, i) => (i === prev.length - 1 ? { ...s, info: name } : s));
      } else {
        // Add a new section
        return [...prev, { id: crypto.randomUUID(), info: name, startDate: "", endDate: "", budget: "" }];
      }
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.post(`/trips/${tripId}/stops`, {
        stops: sections.map((s) => ({
          info: s.info,
          start_date: s.startDate,
          end_date: s.endDate,
          budget: s.budget,
        })),
      });
      navigate(`/trips/${tripId}/itinerary-view`);
    } catch (err) {
      console.error("Failed to save itinerary", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted pb-12">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 text-white px-6 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
            <Compass className="h-4 w-4" />
            Trip #{tripId}
          </div>
          <h1 className="text-2xl font-bold">Build Your Itinerary</h1>
          <p className="text-sm text-white/80 mt-1">
            Add stops with dates and budget for each leg of the trip
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6 space-y-4">
        {sections.map((section, idx) => (
          <Card key={section.id} className="overflow-hidden shadow-sm border-border">
            <div className="flex items-center justify-between px-4 py-3 bg-muted/60 border-b border-border">
              <div className="flex items-center gap-2 font-medium text-sm">
                <MapPin className="h-4 w-4 text-sky-700" />
                Stop {idx + 1}
              </div>
              {sections.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-muted-foreground hover:text-red-500 hover:bg-red-50"
                  onClick={() => removeSection(section.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
            <CardContent className="p-4 space-y-3">
              <Textarea
                placeholder="City, hotel, or activity info for this section"
                value={section.info}
                onChange={(e) => updateSection(section.id, "info", e.target.value)}
                className="bg-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-3 w-3" /> Start Date
                  </label>
                  <Input
                    type="date"
                    value={section.startDate}
                    onChange={(e) => updateSection(section.id, "startDate", e.target.value)}
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-3 w-3" /> End Date
                  </label>
                  <Input
                    type="date"
                    value={section.endDate}
                    onChange={(e) => updateSection(section.id, "endDate", e.target.value)}
                    className="bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                    <Wallet className="h-3 w-3" /> Budget
                  </label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={section.budget}
                    onChange={(e) => updateSection(section.id, "budget", e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button variant="outline" onClick={addSection} className="w-full border-dashed bg-white/50 hover:bg-white text-slate-600">
          <Plus className="h-4 w-4 mr-1.5" /> Add another Stop
        </Button>

        {/* --- MOVED SAVE BUTTON HERE --- */}
        <Button
          onClick={handleSave}
          disabled={saving}
          size="lg"
          className="w-full bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white shadow-md text-base mt-6 mb-2"
        >
          {saving ? "Saving..." : "Save Itinerary & View Activities"}
        </Button>

        {/* Suggestions — auto-scrolling carousel */}
        <div className="pt-4 pb-2">
          <h2 className="text-lg font-semibold mb-4 text-slate-900">
            Suggestions for Places to Visit
          </h2>
          <div
            className="overflow-hidden group"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 2%, black 98%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 2%, black 98%, transparent)",
            }}
          >
            <div className="flex gap-4 w-max animate-marquee group-hover:[animation-play-state:paused] pb-4">
              {[...suggestions, ...suggestions].map((s, i) => (
                <Card
                  key={`${s.name}-${i}`}
                  className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow py-0 gap-0 w-64 shrink-0 border-border/50"
                  onClick={() => handleSuggestionClick(s.name)}
                >
                  <div
                    className="h-36 bg-cover bg-center transition-transform duration-500 hover:scale-105"
                    style={{ backgroundImage: `url(${s.img})` }}
                  />
                  <CardContent className="p-4 bg-white relative z-10">
                    <p className="font-bold text-base mb-1.5 text-slate-900">{s.name}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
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