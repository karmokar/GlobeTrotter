import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import { Search as SearchIcon, SlidersHorizontal, ArrowUpDown, Layers, MapPin } from "lucide-react";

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
      setResults(res.data?.data ?? []);
    } catch (err) {
      console.error("Search failed", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search();
  }, []);

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 text-white px-6 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
            <MapPin className="h-4 w-4" />
            Discover
          </div>
          <h1 className="text-2xl font-bold">Search Activities & Cities</h1>
          <p className="text-sm text-white/80 mt-1">
            Find things to do and add them straight to your trip
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-6">
        {/* Search + controls bar */}
        <div className="bg-background border border-border rounded-xl shadow-sm p-3 flex flex-wrap gap-2 mb-6 -mt-10 relative z-10">
          <div className="relative flex-1 min-w-[180px]">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities or cities..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="sm">
            <Layers className="h-3.5 w-3.5 mr-1.5" /> Group by
          </Button>
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5" /> Filter
          </Button>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-3.5 w-3.5 mr-1.5" /> Sort by
          </Button>
          <Button
            onClick={search}
            disabled={loading}
            className="bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white"
          >
            {loading ? "Searching..." : "Search"}
          </Button>
        </div>

        {/* Results */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            Results {results.length > 0 && `(${results.length})`}
          </h2>

          {loading ? (
            <p className="text-sm text-muted-foreground">Searching...</p>
          ) : results.length === 0 ? (
            <div className="text-center py-16 border border-dashed rounded-xl">
              <SearchIcon className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium mb-1">No results found</p>
              <p className="text-sm text-muted-foreground">
                Try a different search term
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((r) => (
                <Card key={r.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="flex justify-between items-center py-4">
                    <div>
                      <p className="font-medium">{r.name}</p>
                      <p className="text-sm text-muted-foreground">{r.detail}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">₹{r.cost}</span>
                      <Button size="sm" variant="outline">
                        Add to Trip
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}