import { detectGarbage } from "@/lib/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Loader2, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import ImageUploader from "@/components/ImageUploader";

export default function ReportGarbage() {
  const navigate = useNavigate();
  const [image, setImage] = useState<{ file: File; preview: string } | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  const detectLocation = () => {
    setLocating(true);
    setTimeout(() => {
      setLocation({
        lat: 28.6139 + (Math.random() - 0.5) * 0.1,
        lng: 77.209 + (Math.random() - 0.5) * 0.2,
      });
      setLocating(false);
    }, 1500);
  };

  // Flow: Upload image -> Detect garbage (POST /api/detect-garbage) -> Navigate to DetectionResult
  const handleSubmit = async () => {
    if (!image || !location) {
      alert("Please upload image and detect location first");
      return;
    }

    try {
      setDetecting(true);
      const result = await detectGarbage(image.file);
      const confidence = result?.detection?.confidence ?? 0.89;
      const confidencePercent = typeof confidence === "number" && confidence <= 1
        ? Math.round(confidence * 100)
        : Math.round(Number(confidence) || 90);

      navigate("/detection-result", {
        state: {
          imageUrl: result?.image_url ? `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}${result.image_url}` : image.preview,
          imageFile: image.file,
          location,
          confidence: confidencePercent,
        },
      });
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Error detecting garbage");
    } finally {
      setDetecting(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />
      <div className="container mx-auto max-w-lg pt-24 pb-12 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground mb-1">Report Garbage</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Upload an image and let AI detect waste
          </p>

          <div className="space-y-5">
            <ImageUploader
              onImageSelect={(file, preview) => setImage({ file, preview })}
            />

            <div className="glass rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground font-medium">GPS Location</span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={detectLocation}
                  disabled={locating}
                >
                  {locating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Navigation className="h-4 w-4" />
                  )}
                  <span className="ml-1">{locating ? "Detecting..." : "Detect"}</span>
                </Button>
              </div>
              {location && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-xs text-muted-foreground font-mono"
                >
                  {location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E
                </motion.p>
              )}
            </div>

            <Button
              variant="hero"
              className="w-full"
              size="lg"
              disabled={!image || detecting}
              onClick={handleSubmit}
            >
              {detecting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                "Detect Garbage"
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
