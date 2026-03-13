import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: "green" | "amber" | "red" | "blue";
}

const colorMap = {
  green: "text-city-green bg-city-green/10 border-city-green/20",
  amber: "text-city-amber bg-city-amber/10 border-city-amber/20",
  red: "text-city-red bg-city-red/10 border-city-red/20",
  blue: "text-city-blue bg-city-blue/10 border-city-blue/20",
};

export default function DashboardCard({ title, value, icon: Icon, trend, color = "green" }: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-3xl font-bold text-card-foreground">{value}</p>
          {trend && <p className="mt-1 text-xs text-city-green font-medium">{trend}</p>}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg border ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
