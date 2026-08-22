import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import type { User } from "@/types/auth";
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
} from "lucide-react";

interface Trip {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
}

export default function Profile() {
  const [user, setUser] = useState<Partial<User>>({});
  const [preplanned, setPreplanned] = useState<Trip[]>([]);
  const [previous, setPrevious] = useState<Trip[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [meRes, tripsRes] = await Promise.all([
          api.get("/auth/me"),
          api.get("/trips"),
        ]);
        setUser(meRes.data ?? {});

        const trips: Trip[] = tripsRes.data ?? [];
        const today = new Date();
        setPreplanned(trips.filter((t) => new Date(t.end_date) >= today));
        setPrevious(trips.filter((t) => new Date(t.end_date) < today));
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    // No PUT /profile route exists yet on the backend — this is a no-op for now.
    setSaving(true);
    setTimeout(() => setSaving(false), 400);
  };

  const initials = (user.name || "?")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const renderTripList = (
    title: string,
    list: Trip[],
    icon: React.ReactNode,
    emptyText: string,
  ) => (
    <Card className="overflow-hidden py-0 gap-0">
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-900 to-sky-700 text-white">
        <h2 className="text-sm font-semibold flex items-center gap-1.5">
          {icon} {title}
        </h2>
        <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">
          {list.length}
        </span>
      </div>
      <CardContent className="p-4">
        {list.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-2">
            {emptyText}
          </p>
        ) : (
          <div className="space-y-2">
            {list.map((t) => (
              <div
                key={t.id}
                className="flex justify-between items-center border rounded-lg px-3 py-2"
              >
                <span className="text-sm font-medium">{t.name}</span>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 text-white px-6 py-10">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-white/15 border border-white/30 flex items-center justify-center text-xl font-semibold">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold">
              {user.name || "Your Profile"}
            </h1>
            <p className="text-sm text-white/80">
              {user.email || "Update your details below"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Left — Details form */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <h2 className="text-sm font-semibold text-muted-foreground">
                Your Details
              </h2>

              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />{" "}
                  Name
                </label>
                <Input
                  value={user.name || ""}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground" /> Email
                </label>
                <Input
                  value={user.email || ""}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" /> Phone
                </label>
                <Input
                  value={user.phone || ""}
                  onChange={(e) => setUser({ ...user, phone: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />{" "}
                    City
                  </label>
                  <Input
                    value={user.city || ""}
                    onChange={(e) => setUser({ ...user, city: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-muted-foreground" />{" "}
                    Country
                  </label>
                  <Input
                    value={user.country || ""}
                    onChange={(e) =>
                      setUser({ ...user, country: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white"
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>

          {/* Right — Trip lists, stacked */}
          <div className="space-y-6">
            {renderTripList(
              "Preplanned Trips",
              preplanned,
              <Calendar className="h-3.5 w-3.5" />,
              "No upcoming journeys",
            )}
            {renderTripList(
              "Previous Trips",
              previous,
              <Calendar className="h-3.5 w-3.5" />,
              "No previous journeys",
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
