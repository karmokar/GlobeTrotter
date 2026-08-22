import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import type { User } from "@/types/auth";

interface Trip {
  id: number;
  name: string;
}

export default function profile() {
  const [user, setUser] = useState<Partial<User>>({});
  const [preplanned, setPreplanned] = useState<Trip[]>([]);
  const [previous, setPrevious] = useState<Trip[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile");
        setUser(res.data.data.user);
        setPreplanned(res.data.data.preplanned_trips);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put("/profile", user);
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted p-6">
      <h1 className="text-2xl font-bold mb-6">Profile & Settings</h1>

      <Card className="max-w-xl mb-6">
        <CardHeader>
          <CardTitle className="text-base">Your Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              value={user.name || ""}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input
              value={user.email || ""}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label>Phone</Label>
            <Input
              value={user.phone || ""}
              onChange={(e) => setUser({ ...user, phone: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>City</Label>
              <Input
                value={user.city || ""}
                onChange={(e) => setUser({ ...user, city: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Country</Label>
              <Input
                value={user.country || ""}
                onChange={(e) => setUser({ ...user, country: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      <div className="max-w-xl grid grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold mb-2">Preplanned Trips</h2>
          <div className="space-y-2">
            {preplanned.map((t) => (
              <Card key={t.id}>
                <CardContent className="flex justify-between items-center py-2">
                  <span>{t.name}</span>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Previous Trips</h2>
          <div className="space-y-2">
            {previous.map((t) => (
              <Card key={t.id}>
                <CardContent className="flex justify-between items-center py-2">
                  <span>{t.name}</span>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
