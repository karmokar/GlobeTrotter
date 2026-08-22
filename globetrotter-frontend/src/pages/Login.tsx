import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
import type { AuthResponse } from "@/types/auth";
import { Plane, MapPin, Compass } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post<AuthResponse>("/auth/login", {
        email,
        password,
      });
      console.log("BACKEND SENT THIS:", res.data);
      localStorage.setItem("token", res.data.token);
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-border">
        {/* Left — travel hero side */}
        <div className="hidden md:flex relative flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 p-10 text-white overflow-hidden">
          {/* decorative dotted route + animated plane */}
          <svg
            className="absolute inset-0 w-full h-full opacity-70"
            viewBox="0 0 400 500"
          >
            <path
              id="route-path"
              d="M20,450 Q100,350 150,300 T260,180 T340,60"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
              opacity="0.5"
            />
            <circle cx="20" cy="450" r="5" fill="white" opacity="0.6" />
            <circle cx="150" cy="300" r="5" fill="white" opacity="0.6" />
            <circle cx="260" cy="180" r="5" fill="white" opacity="0.6" />
            <circle cx="340" cy="60" r="5" fill="white" opacity="0.6" />

            {/* animated plane — nose points along +x, rotate="auto" handles the rest */}
            <path d="M14,0 L-8,-7 L-3,0 L-8,7 Z" fill="white">
              <animateMotion
                dur="14s"
                repeatCount="indefinite"
                rotate="auto"
                path="M20,450 Q100,350 150,300 T260,180 T340,60"
              />
            </path>
          </svg>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Compass className="h-6 w-6" />
              GlobeTrotter
            </div>
            <p className="mt-4 text-sm text-white/80 max-w-xs">
              Plan multi-city trips, track your budget, and turn every itinerary
              into an adventure worth sharing.
            </p>
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="h-4 w-4" /> 120+ destinations
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Plane className="h-4 w-4" /> Trips planned by travelers like you
            </div>
          </div>
        </div>

        {/* Right — login form */}
        <div className="bg-background p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-8 text-center md:text-left">
           <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-900 to-sky-700 bg-clip-text text-transparent">
  Welcome back
</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Log in to continue planning your next trip
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <p className="text-sm text-center text-muted-foreground pt-2">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="underline font-medium text-foreground"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
