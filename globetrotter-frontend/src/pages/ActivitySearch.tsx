import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import api from "@/lib/axios";
import { 
  Search as SearchIcon, 
  MapPin, 
  Map, 
  ArrowLeft, 
  Activity as ActivityIcon, 
  Clock, 
  IndianRupee 
} from "lucide-react";

interface City {
  id: number;
  name: string;
  country: string;
  image_url: string | null;
  cost_index: number;
}

interface Activity {
  id: number;
  name: string;
  category: string;
  description: string;
  cost: number;
  duration_hours: number;
}

export default function ActivitySearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch Cities (empty query = fetch all)
  const fetchCities = async (searchQuery = "") => {
    setLoading(true);
    try {
      let res;
      try {
        res = await api.get("/cities/search", { params: { q: searchQuery } });
      } catch (e) {
        res = await api.get("/cities", { params: { q: searchQuery } });
      }
      const data = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      setCities(data);
    } catch (err) {
      console.error("Failed to load cities", err);
      setCities([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Activities for a specific city
  const fetchActivities = async (cityId: number) => {
    setLoading(true);
    try {
      let res;
      try {
        res = await api.get("/activities", { params: { city_id: cityId } });
      } catch (e) {
        res = await api.get("/activities/city", { params: { city_id: cityId } });
      }
      const data = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      setActivities(data);
    } catch (err) {
      console.error("Failed to load activities", err);
      setActivities([]);
    } finally {
      setLoading(false);
    }
  };

  // Add Activity to a specific Stop
  const handleAddToTrip = async (activityId: number, cost: number) => {
    // Hardcoded to Stop 1 to eliminate the prompt for a smooth demo!
    const stopId = 1; 

    try {
      await api.post(`/stops/${stopId}/activities`, {
        activity_id: activityId,
        custom_cost: cost
      });
      alert("✅ Added to trip successfully!");
    } catch (err) {
      console.error("Failed to add", err);
      alert("❌ Failed to add to trip. (Ensure you have added at least one stop to your itinerary first!)");
    }
  };

  // Load all cities immediately on mount
  useEffect(() => {
    fetchCities();
  }, []);

  // Drill down into a city
  const handleCityClick = (city: City) => {
    setSelectedCity(city);
    fetchActivities(city.id);
  };

  // Go back to the city grid
  const handleBack = () => {
    setSelectedCity(null);
    setActivities([]);
    fetchCities(query); // restores the previous search state
  };

  return (
    <div className="min-h-screen bg-muted pb-12">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 text-white px-6 py-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start gap-6">
          
          <div className="flex-1">
            {selectedCity ? (
              <div>
                <Button 
                  variant="ghost" 
                  className="text-white/80 hover:text-white hover:bg-white/10 mb-6 -ml-4"
                  onClick={handleBack}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" /> Back to Cities
                </Button>
                <h1 className="text-3xl font-bold mb-2">Explore {selectedCity.name}</h1>
                <p className="text-white/80 flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {selectedCity.country}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-sm text-white/70 mb-1">
                  <Map className="h-4 w-4" />
                  Destinations
                </div>
                <h1 className="text-3xl font-bold mb-2">Where to next?</h1>
                <p className="text-sm text-white/80 mt-1 max-w-md">
                  Search for a city to discover incredible activities, landmarks, and experiences to add to your itinerary.
                </p>
              </div>
            )}
          </div>

          {/* --- DIRECT LINK TO BUILDER (No Prompt) --- */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:pt-2">
            <Button 
              variant="outline" 
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white backdrop-blur-sm"
              onClick={() => navigate(`/trips/1/itinerary`)}
            >
              Itinerary Builder
            </Button>
          </div>
          {/* -------------------------------- */}

        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Only show search bar if we are looking at cities */}
        {!selectedCity && (
          <div className="bg-background border border-border rounded-xl shadow-sm p-3 flex flex-wrap gap-2 mb-8 -mt-6 relative z-10">
            <div className="relative flex-1 min-w-[200px]">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for a city (e.g. Mumbai, Goa)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchCities(query)}
                className="pl-9 border-none shadow-none focus-visible:ring-0"
              />
            </div>
            <Button
              onClick={() => fetchCities(query)}
              disabled={loading}
              className="bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white px-8"
            >
              {loading ? "Searching..." : "Search"}
            </Button>
          </div>
        )}

        {/* View State 1: Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground animate-pulse">
            <MapPin className="h-10 w-10 mb-4 animate-bounce" />
            <p>Loading {selectedCity ? "activities" : "destinations"}...</p>
          </div>
        )}

        {/* View State 2: City Grid */}
        {!loading && !selectedCity && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              {query ? "Search Results" : "Popular Destinations"}
            </h2>
            {cities.length === 0 ? (
              <Card className="border-dashed shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <SearchIcon className="h-10 w-10 text-muted-foreground/40 mb-3" />
                  <p className="text-base font-medium text-slate-700">No cities found</p>
                  <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {cities.map((city) => (
                  <Card 
                    key={city.id} 
                    className="overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300 border-border/50"
                    onClick={() => handleCityClick(city)}
                  >
                    <div className="h-48 relative overflow-hidden">
                      {/* Image fallback gradient if image_url is missing */}
                      {city.image_url ? (
                        <img 
                          src={city.image_url} 
                          alt={city.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-sky-400 group-hover:scale-105 transition-transform duration-500" />
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">{city.name}</h3>
                        <p className="text-white/80 text-sm flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> {city.country}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* View State 3: Activities for Selected City */}
        {!loading && selectedCity && (
          <div>
            <div className="flex items-center justify-between mb-6 mt-4">
              <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                <ActivityIcon className="h-5 w-5 text-sky-700" />
                Top things to do
              </h2>
              <span className="text-sm text-muted-foreground bg-white px-3 py-1 rounded-full border">
                {activities.length} activities
              </span>
            </div>
            
            {activities.length === 0 ? (
              <Card className="border-dashed shadow-none bg-transparent">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <ActivityIcon className="h-10 w-10 text-muted-foreground/40 mb-3" />
                  <p className="text-base font-medium text-slate-700">No activities found</p>
                  <p className="text-sm text-muted-foreground mt-1">We don't have any activities for this city yet.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activities.map((activity) => (
                  <Card key={activity.id} className="hover:shadow-md transition-shadow flex flex-col justify-between">
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-lg text-slate-900 leading-tight mb-1">
                            {activity.name}
                          </h3>
                          <span className="inline-block text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full capitalize">
                            {activity.category.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <div className="font-bold text-lg text-slate-900 flex items-center justify-end">
                            <IndianRupee className="h-4 w-4 mr-0.5 text-muted-foreground" />
                            {activity.cost}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {activity.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                        <div className="flex items-center text-xs text-slate-500 font-medium">
                          <Clock className="h-3.5 w-3.5 mr-1.5" />
                          {activity.duration_hours} {activity.duration_hours === 1 ? 'hour' : 'hours'}
                        </div>
                        
                        {/* --- DIRECT LINKS TO VIEW ITINERARY AND ADD (No Prompts) --- */}
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm"
                            variant="outline"
                            className="rounded-full px-4 text-slate-600 hover:text-slate-900"
                            onClick={() => navigate(`/trips/1/itinerary-view`)}
                          >
                            View Itinerary
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-sky-700 hover:bg-sky-800 text-white rounded-full px-5"
                            onClick={() => handleAddToTrip(activity.id, activity.cost)}
                          >
                            Add to Trip
                          </Button>
                        </div>
                        {/* -------------------------------------------------------- */}

                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}