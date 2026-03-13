import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FileText, CheckCircle2, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";
import MapView from "@/components/MapView";
import { getDashboard, getReports } from "@/lib/api";
import { weeklyData, areaScores } from "@/data/mockData";
import { GarbagePin } from "@/components/MapView";
import { formatDistanceToNow } from "date-fns";

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const pieColors = ["hsl(152,60%,42%)", "hsl(38,92%,50%)", "hsl(0,72%,51%)"];

const statusBadge = {
  pending: "bg-city-amber/10 text-city-amber",
  cleaned: "bg-city-green/10 text-city-green",
  alert: "bg-city-red/10 text-city-red",
};

function formatNumber(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    refetchInterval: 10000,
  });

  const { data: reports = [], isLoading: reportsLoading } = useQuery({
    queryKey: ["reports"],
    queryFn: getReports,
    refetchInterval: 10000,
  });

  const pins: GarbagePin[] = (reports as Array<Record<string, unknown>>).map((item) => {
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

  const statusData = stats
    ? [
      { name: "Cleaned", value: stats.cleaned_reports ?? 0 },
      { name: "Pending", value: stats.pending_reports ?? 0 },
      { name: "Alert", value: stats.active_alerts ?? 0 },
    ]
    : [
      { name: "Cleaned", value: 0 },
      { name: "Pending", value: 0 },
      { name: "Alert", value: 0 },
    ];

  const recentReports = (reports as Array<Record<string, unknown>>)
    .slice(0, 5)
    .map((r) => {
      const ts = r.timestamp as string | undefined;
      const time = ts ? formatDistanceToNow(new Date(ts), { addSuffix: true }) : "N/A";
      const conf = r.detection_confidence as number | undefined;
      const confPct = typeof conf === "number" ? (conf <= 1 ? Math.round(conf * 100) : Math.round(conf)) : 0;
      const status = String(r.status || "pending").toLowerCase() as "pending" | "cleaned" | "alert";
      const lat = Number(r.latitude);
      const lng = Number(r.longitude);
      return {
        id: String(r._id ?? "").slice(-6),
        location: String(r.description || `${lat.toFixed(4)}, ${lng.toFixed(4)}`),
        time,
        status,
        confidence: confPct,
      };
    });

  return (
    <div className="min-h-screen gradient-hero">
      <Navbar />
      <div className="container mx-auto pt-20 pb-8 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground mb-1">Smart Dashboard</h1>
          <p className="text-sm text-muted-foreground mb-6">Real-time waste management analytics</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <DashboardCard
              title="Total Reports"
              value={statsLoading ? "..." : formatNumber(stats?.total_reports ?? 0)}
              icon={FileText}
              trend=""
              color="blue"
            />
            <DashboardCard
              title="Cleaned"
              value={statsLoading ? "..." : formatNumber(stats?.cleaned_reports ?? 0)}
              icon={CheckCircle2}
              trend=""
              color="green"
            />
            <DashboardCard
              title="Pending"
              value={statsLoading ? "..." : formatNumber(stats?.pending_reports ?? 0)}
              icon={Clock}
              color="amber"
            />
            <DashboardCard
              title="Alerts"
              value={statsLoading ? "..." : formatNumber(stats?.active_alerts ?? 0)}
              icon={AlertTriangle}
              color="red"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="glass rounded-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" /> Weekly Reports
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(220,10%,55%)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(220,10%,55%)" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(220,30%,10%)",
                      border: "1px solid hsl(220,20%,20%)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "hsl(220,10%,90%)",
                    }}
                  />
                  <Bar dataKey="reports" fill="hsl(152,60%,42%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cleaned" fill="hsl(210,80%,55%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Status Breakdown</h3>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={180}>
                  <PieChart>
                    <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value" stroke="none">
                      {statusData.map((_, i) => (
                        <Cell key={i} fill={pieColors[i]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3 flex-1">
                  <h4 className="text-xs text-muted-foreground font-medium">Area Scores</h4>
                  {areaScores.map((a) => (
                    <div key={a.area} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-14">{a.area}</span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full gradient-green rounded-full" style={{ width: `${a.score}%` }} />
                      </div>
                      <span className="text-xs font-mono text-foreground w-8">{a.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Live Locations</h3>
              <MapView pins={reportsLoading ? [] : pins} className="h-[300px]" />
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Recent Reports</h3>
              <div className="space-y-3">
                {recentReports.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4">No reports yet</p>
                ) : (
                  recentReports.map((r) => (
                    <div key={r.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-muted-foreground">{r.id}</span>
                        <div>
                          <p className="text-sm text-foreground font-medium">{r.location}</p>
                          <p className="text-xs text-muted-foreground">{r.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusBadge[r.status as keyof typeof statusBadge] ?? "bg-muted"}`}>
                          {r.status}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground">{r.confidence}%</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
