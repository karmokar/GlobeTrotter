import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
import type { AuthResponse } from "@/types/auth";
import { Compass, MapPin, ShieldCheck } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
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
      const res = await api.post<AuthResponse>("/auth/signup", {
        name,
        email,
        phone,
        city,
        country,
        password,
      });
      login(res.data.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("Signup failed. Try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4 py-8">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-border">
        {/* Left — travel hero side */}
        <div className="hidden md:flex relative flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-700 p-10 text-white overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full opacity-70"
            viewBox="0 0 400 500"
          >
            <path
              d="M10,490 C120,380 60,260 180,220 C300,180 260,80 390,10"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="6 8"
              fill="none"
              opacity="0.5"
            />
            <circle cx="10" cy="490" r="5" fill="white" opacity="0.6" />
            <circle cx="180" cy="220" r="5" fill="white" opacity="0.6" />
            <circle cx="390" cy="10" r="5" fill="white" opacity="0.6" />
            <path d="M14,0 L-8,-7 L-3,0 L-8,7 Z" fill="white">
              <animateMotion
                dur="14s"
                repeatCount="indefinite"
                rotate="auto"
                path="M10,490 C120,380 60,260 180,220 C300,180 260,80 390,10"
              />
            </path>
          </svg>

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Compass className="h-6 w-6" />
              GlobeTrotter
            </div>
            <p className="mt-4 text-sm text-white/80 max-w-xs">
              Join thousands of travelers building multi-city itineraries,
              tracking budgets, and sharing their journeys.
            </p>
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="h-4 w-4" /> Explore 120+ destinations
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <ShieldCheck className="h-4 w-4" /> Your data stays private
            </div>
          </div>
        </div>

        {/* Right — signup form */}
        <div className="bg-background p-8 sm:p-10 flex flex-col justify-center max-h-[90vh] overflow-y-auto">
          <div className="mb-6 text-center md:text-left">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-900 to-sky-700 bg-clip-text text-transparent">
              Create your account
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Start planning your next adventure
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Name</label>
              <Input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              <label className="text-sm font-medium">Phone Number</label>
              <Input
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">City</label>
                <Input
                  type="text"
                  placeholder="Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Country</label>
                <Input
                  type="text"
                  placeholder="India"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-900 to-sky-700 hover:from-indigo-800 hover:to-sky-600 text-white mt-2"
            >
              {loading ? "Creating account..." : "Sign up"}
            </Button>

            <p className="text-sm text-center text-muted-foreground pt-2">
              Already have an account?{" "}
              <Link
                to="/login"
                className="underline font-medium text-foreground"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
