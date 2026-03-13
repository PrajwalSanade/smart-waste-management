import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import MapView, { GarbagePin } from "@/components/MapView";
import { useState, useEffect } from "react";
import { getReports } from "@/lib/api";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function LiveMap() {
  const { state } = useLocation();
  const [pins, setPins] = useState<GarbagePin[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "cleaned" | "alert">("all");
  const [heatmap, setHeatmap] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchReports = () => {
      getReports()
        .then((data: Array<Record<string, unknown>>) => {
          if (!isMounted) return;
          const formattedPins: GarbagePin[] = (data || []).map((item: Record<string, unknown>) => {
            const conf = item.detection_confidence as number | undefined;
            const confidenceNum = typeof conf === "number" ? (conf <= 1 ? Math.round(conf * 100) : Math.round(conf)) : 0;
            const status = String(item.status || "Pending").toLowerCase() as "pending" | "cleaned" | "alert";
            const imageUrl = item.image_url as string | undefined;
            const fullImageUrl = imageUrl?.startsWith("/") ? `${API_BASE}${imageUrl}` : imageUrl;
            const lat = Number(item.latitude);
            const lng = Number(item.longitude);
            return {
              id: String(item._id ?? ""),
              lat,
              lng,
              status: status === "alert" ? status : status === "cleaned" ? "cleaned" : "pending",
              confidence: confidenceNum,
              location: String(item.description || `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`),
              imageUrl: fullImageUrl,
            };
          });
          const newPin = state?.newPin as GarbagePin | undefined;
          setPins(newPin ? [newPin, ...formattedPins] : formattedPins);
        })
        .catch((err) => console.error("Error fetching reports:", err))
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    };

    fetchReports();
    const intervalId = setInterval(fetchReports, 10000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [state?.newPin]);

  const filtered = filter === "all" ? pins : pins.filter((p) => p.status === filter);

  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />
      <div className="container mx-auto pt-20 pb-8 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> Live Map
              </h1>
              <p className="text-sm text-muted-foreground">
                {loading ? "Loading..." : `${pins.length} garbage reports tracked`}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-end">
              <button
                onClick={() => setHeatmap(!heatmap)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${heatmap ? "bg-city-green text-white border-city-green" : "border-muted bg-transparent text-muted-foreground hover:bg-muted"
                  }`}
              >
                🔥 Heatmap
              </button>

              <div className="w-px h-6 bg-border mx-1"></div>

              <Filter className="h-4 w-4 text-muted-foreground mr-1" />
              {(["all", "pending", "cleaned", "alert"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <MapView pins={filtered} showHeatmap={heatmap} className="h-[calc(100vh-160px)]" />
        </motion.div>
      </div>
    </div>
  );
}
