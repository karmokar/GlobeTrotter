import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";

interface Result {
  id: number;
  name: string;
  detail: string;
  cost: number;
}

export default function ActivitySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    try {
      const res = await api.get("/activities/search", { params: { q: query } });
      setResults(res.data.data);
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search();
  }, []);

  return (
    <div className="min-h-screen bg-muted p-6">
      <h1 className="text-2xl font-bold mb-4">Search Activities</h1>
      <div className="flex gap-2 max-w-xl mb-6">
        <Input
          placeholder="Search activities or cities..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
        />
        <Button onClick={search} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </Button>
      </div>

      <div className="space-y-2 max-w-xl">
        {results.map((r) => (
          <Card key={r.id}>
            <CardContent className="flex justify-between items-center py-3">
              <div>
                <p className="font-medium">{r.name}</p>
                <p className="text-sm text-muted-foreground">{r.detail}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm">₹{r.cost}</span>
                <Button size="sm" variant="outline">
                  Add to Trip
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {!loading && results.length === 0 && (
          <p className="text-muted-foreground text-sm">No results found.</p>
        )}
      </div>
    </div>
  );
}
