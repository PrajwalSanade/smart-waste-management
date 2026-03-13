import { motion } from "framer-motion";
import { Truck, Navigation, Clock, Fuel, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import MapView from "@/components/MapView";
import { mockPins } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const routeStops = [
  { name: "Karol Bagh (Alert)", time: "8:00 AM", dist: "0 km" },
  { name: "Chandni Chowk (Alert)", time: "8:18 AM", dist: "4.2 km" },
  { name: "Connaught Place", time: "8:35 AM", dist: "7.8 km" },
  { name: "Mayur Vihar", time: "9:05 AM", dist: "15.1 km" },
  { name: "Rohini", time: "9:40 AM", dist: "24.3 km" },
  { name: "Noida Sec 18", time: "10:10 AM", dist: "32.7 km" },
];

export default function RouteOptimization() {
  const [optimized, setOptimized] = useState(false);

  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />
      <div className="container mx-auto pt-20 pb-8 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Truck className="h-5 w-5 text-primary" /> Route Optimization
              </h1>
              <p className="text-sm text-muted-foreground">AI-optimized collection routes</p>
            </div>
            <Button variant="hero" onClick={() => setOptimized(true)}>
              <Navigation className="mr-1 h-4 w-4" /> Optimize Route
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Map */}
            <div className="lg:col-span-2">
              <MapView pins={mockPins.filter((p) => p.status !== "cleaned")} showRoute={optimized} className="h-[500px]" />
            </div>

            {/* Route details */}
            <div className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="glass rounded-xl p-4 text-center">
                  <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">2h 10m</p>
                  <p className="text-[10px] text-muted-foreground">Est. Time</p>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <Fuel className="h-5 w-5 text-city-amber mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">32.7 km</p>
                  <p className="text-[10px] text-muted-foreground">Total Distance</p>
                </div>
              </div>

              {/* Stops */}
              <div className="glass rounded-xl p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">Route Stops</h3>
                <div className="space-y-0">
                  {routeStops.map((stop, i) => (
                    <motion.div
                      key={stop.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: optimized ? 1 : 0.4, x: 0 }}
                      transition={{ delay: optimized ? i * 0.1 : 0 }}
                      className="flex items-start gap-3 py-2"
                    >
                      <div className="flex flex-col items-center">
                        <div className={`h-3 w-3 rounded-full border-2 ${i === 0 ? "border-city-green bg-city-green" : "border-primary bg-transparent"}`} />
                        {i < routeStops.length - 1 && <div className="w-px h-8 bg-border" />}
                      </div>
                      <div className="flex-1 -mt-0.5">
                        <p className="text-sm text-foreground font-medium">{stop.name}</p>
                        <div className="flex gap-3 text-[10px] text-muted-foreground">
                          <span>{stop.time}</span>
                          <span>{stop.dist}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {optimized && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-xl p-4 border border-city-green/20"
                >
                  <div className="flex items-center gap-2 text-city-green text-sm font-medium">
                    <MapPin className="h-4 w-4" />
                    Route Optimized!
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Saved ~8.3 km and 25 min vs. sequential route. Alerts prioritized first.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
