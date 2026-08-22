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
  { name: "Eiffel Tower", tag: "Landmark" },
  { name: "Louvre Museum", tag: "Culture" },
  { name: "Seine River Cruise", tag: "Activity" },
  { name: "Local Food Tour", tag: "Food" },
  { name: "Montmartre Walk", tag: "Sightseeing" },
  { name: "Versailles Day Trip", tag: "Excursion" },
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
    <div className="min-h-screen bg-muted">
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
          <Card key={section.id} className="overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-muted/60 border-b border-border">
              <div className="flex items-center gap-2 font-medium text-sm">
                <MapPin className="h-4 w-4 text-sky-700" />
                Section {idx + 1}
              </div>
              {sections.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-muted-foreground hover:text-red-500"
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
              />
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-3 w-3" /> Start Date
                  </label>
                  <Input
                    type="date"
                    value={section.startDate}
                    onChange={(e) => updateSection(section.id, "startDate", e.target.value)}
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
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button variant="outline" onClick={addSection} className="w-full">
          <Plus className="h-4 w-4 mr-1.5" /> Add another Section
        </Button>

        {/* Suggestions */}
        <div className="pt-4">
          <h2 className="text-sm font-semibold mb-3 text-muted-foreground">
            Suggested Places & Activities
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {suggestions.map((s) => (
              <Card
                key={s.name}
                className="cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-3">
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.tag}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white"
        >
          {saving ? "Saving..." : "Save Itinerary"}
        </Button>
      </div>
    </div>
  );
}