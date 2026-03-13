import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Recycle, MapPin, BarChart3, Camera, Truck, Shield, Zap, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Camera, title: "AI Detection", desc: "Upload garbage images and let AI detect waste types instantly" },
  { icon: MapPin, title: "Live Mapping", desc: "Real-time garbage pins appear on an interactive city map" },
  { icon: BarChart3, title: "Smart Dashboard", desc: "Monitor city cleanliness with data-driven insights" },
  { icon: Truck, title: "Route Optimization", desc: "Optimized collection routes save time and fuel" },
  { icon: Shield, title: "Citizen Reporting", desc: "Empower citizens to report waste with one click" },
  { icon: Zap, title: "Real-time Alerts", desc: "Instant notifications for high-priority waste zones" },
];

export default function Landing() {
  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-city-green blur-[100px]" />
          <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-city-teal blur-[120px]" />
        </div>

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-6">
              <Globe className="h-3 w-3" /> Smart City Initiative
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight">
              AI Powered
              <span className="block text-gradient-green">Smart Waste</span>
              Management System
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Revolutionizing urban waste management through AI-powered detection,
              real-time monitoring, and intelligent route optimization.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/report">
                  <Camera className="mr-2 h-5 w-5" /> Report Garbage
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/dashboard">
                  <BarChart3 className="mr-2 h-5 w-5" /> View Dashboard
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { val: "2,847", label: "Reports Filed" },
              { val: "94%", label: "Detection Accuracy" },
              { val: "1,203", label: "Issues Resolved" },
              { val: "12", label: "Active Zones" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-gradient-green">{stat.val}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mt-2 text-muted-foreground">End-to-end waste management powered by AI</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-colors group"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl font-bold text-foreground">Simple Workflow</h2>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0">
            {[
              { step: "1", title: "Upload Image", icon: Camera },
              { step: "2", title: "AI Detects", icon: Zap },
              { step: "3", title: "Pin on Map", icon: MapPin },
              { step: "4", title: "Track & Clean", icon: Recycle },
            ].map((s, i) => (
              <div key={s.step} className="flex items-center flex-1 w-full md:w-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="glass rounded-xl p-5 text-center flex-1"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-green text-primary-foreground font-bold text-sm mx-auto mb-3">
                    {s.step}
                  </div>
                  <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">{s.title}</p>
                </motion.div>
                {i < 3 && (
                  <div className="hidden md:block w-8 border-t border-dashed border-primary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto text-center text-xs text-muted-foreground">
          <p>Smart Garbage Detection &amp; Management System — Built for Hackathon 2026</p>
        </div>
      </footer>
    </div>
  );
}
