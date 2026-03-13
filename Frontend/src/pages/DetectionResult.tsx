import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Percent, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { reportGarbage } from "@/lib/api";


export default function DetectionResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const {
    imageUrl = "",
    imageFile,
    location = { lat: 28.61, lng: 77.21 },
    confidence = 92,
  } = state || {};

  useEffect(() => {
    if (!state) {
      navigate("/report", { replace: true });
    }
  }, [state, navigate]);

  const detectedItems = [
    { type: "Plastic Waste", conf: confidence },
    { type: "Paper/Cardboard", conf: Math.max(confidence - 12, 60) },
    { type: "Organic Waste", conf: Math.max(confidence - 25, 45) },
  ];

  const addToMap = async () => {
    try {
      setSubmitting(true);
      const formData = new FormData();

      if (imageFile instanceof File) {
        formData.append("file", imageFile);
      } else if (imageUrl && imageUrl.startsWith("blob:")) {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], "garbage.jpg", { type: blob.type });
        formData.append("file", file);
      } else {
        alert("No image available to add to map. Please go back and try again.");
        setSubmitting(false);
        return;
      }

      formData.append("latitude", location.lat.toString());
      formData.append("longitude", location.lng.toString());
      formData.append("description", "Garbage detected by AI");

      await reportGarbage(formData);
      navigate("/map");
    } catch (error) {
      console.error("Error reporting garbage:", error);
      alert(error instanceof Error ? error.message : "Failed to add to map");
    } finally {
      setSubmitting(false);
    }
  };

  const apiBase = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
  const displayImageUrl = imageUrl?.startsWith("/") ? `${apiBase}${imageUrl}` : imageUrl;

  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />
      <div className="container mx-auto max-w-lg pt-24 pb-12 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div className="flex items-center gap-2 text-city-green">
            <CheckCircle2 className="h-5 w-5" />
            <h1 className="text-xl font-bold">Garbage Detected!</h1>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-border">
            {displayImageUrl ? (
              <img src={displayImageUrl} alt="Detected" className="w-full max-h-56 object-cover" />
            ) : (
              <div className="w-full h-56 bg-muted flex items-center justify-center text-muted-foreground text-sm">
                No image available
              </div>
            )}
            <div className="absolute inset-0 border-2 border-city-green/40 rounded-xl pointer-events-none" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-4 left-4 right-12 bottom-12 border-2 border-city-green rounded-md pointer-events-none"
            >
              <span className="absolute -top-3 left-2 bg-city-green text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded">
                Waste Detected
              </span>
            </motion.div>
          </div>

          <div className="glass rounded-xl p-4 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Detection Results</h3>
            {detectedItems.map((item, i) => (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-muted-foreground">{item.type}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.conf}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                      className="h-full gradient-green rounded-full"
                    />
                  </div>
                  <span className="text-xs font-mono text-foreground w-8">{item.conf}%</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Detected Location</p>
              <p className="text-sm font-mono text-foreground">{location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E</p>
            </div>
            <div className="ml-auto flex items-center gap-1 text-xs text-primary">
              <Percent className="h-3 w-3" />
              <span className="font-bold">{confidence}%</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate("/report")}>
              Report Another
            </Button>
            <Button variant="hero" className="flex-1" onClick={addToMap} disabled={submitting}>
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Add to Map <ArrowRight className="ml-1 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
