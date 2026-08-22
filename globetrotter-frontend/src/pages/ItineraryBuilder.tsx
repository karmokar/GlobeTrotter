import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/axios";

interface Section {
  id: string;
  info: string;
  startDate: string;
  endDate: string;
  budget: string;
}

export default function itineraryBuilder() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [sections, setSections] = useState<Section[]>([
    {
      id: crypto.randomUUID(),
      info: "",
      startDate: "",
      endDate: "",
      budget: "",
    },
  ]);
  const [saving, setSaving] = useState(false);

  const addSection = () => {
    setSections([
      ...sections,
      {
        id: crypto.randomUUID(),
        info: "",
        startDate: "",
        endDate: "",
        budget: "",
      },
    ]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, field: keyof Section, value: string) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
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
      navigate(`/trips/${tripId}/itineary-view`);
    } catch (err) {
      console.error("Failed to save itinerary", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted p-6">
      <h1 className="text-2xl font-bold mb-6">Build Itinerary</h1>
      <div className="space-y-4 max-w-2xl">
        {sections.map((section, idx) => (
          <Card key={section.id}>
            <CardHeader>
              <CardTitle className="text-base">Section {idx + 1}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                placeholder="City, hotel, or activity info for this section"
                value={section.info}
                onChange={(e) =>
                  updateSection(section.id, "info", e.target.value)
                }
              />
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={section.startDate}
                    onChange={(e) =>
                      updateSection(section.id, "startDate", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={section.endDate}
                    onChange={(e) =>
                      updateSection(section.id, "endDate", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label>Budget</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={section.budget}
                    onChange={(e) =>
                      updateSection(section.id, "budget", e.target.value)
                    }
                  />
                </div>
              </div>
              {sections.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeSection(section.id)}
                >
                  Remove Section
                </Button>
              )}
            </CardContent>
          </Card>
        ))}

        <Button variant="outline" onClick={addSection} className="w-full">
          + Add another Section
        </Button>

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? "Saving..." : "Save Itinerary"}
        </Button>
      </div>
    </div>
  );
}
