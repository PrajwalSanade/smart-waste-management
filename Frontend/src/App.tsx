import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import ReportGarbage from "./pages/ReportGarbage";
import DetectionResult from "./pages/DetectionResult";
import LiveMap from "./pages/LiveMap";
import Dashboard from "./pages/Dashboard";
import RouteOptimization from "./pages/RouteOptimization";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/report" element={<ReportGarbage />} />
          <Route path="/detection-result" element={<DetectionResult />} />
          <Route path="/map" element={<LiveMap />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/routes" element={<RouteOptimization />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
