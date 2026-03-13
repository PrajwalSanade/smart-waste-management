import { GarbagePin } from "@/components/MapView";

export const mockPins: GarbagePin[] = [
  { id: "1", lat: 28.6, lng: 77.2, status: "pending", confidence: 94, location: "Connaught Place, Delhi" },
  { id: "2", lat: 28.55, lng: 77.25, status: "cleaned", confidence: 88, location: "Lajpat Nagar, Delhi" },
  { id: "3", lat: 28.65, lng: 77.15, status: "alert", confidence: 97, location: "Karol Bagh, Delhi" },
  { id: "4", lat: 28.58, lng: 77.3, status: "pending", confidence: 82, location: "Mayur Vihar, Delhi" },
  { id: "5", lat: 28.7, lng: 77.1, status: "pending", confidence: 91, location: "Rohini, Delhi" },
  { id: "6", lat: 28.52, lng: 77.18, status: "cleaned", confidence: 85, location: "Saket, Delhi" },
  { id: "7", lat: 28.63, lng: 77.22, status: "alert", confidence: 96, location: "Chandni Chowk, Delhi" },
  { id: "8", lat: 28.57, lng: 77.35, status: "pending", confidence: 79, location: "Noida Sec 18" },
];

export const weeklyData = [
  { day: "Mon", reports: 12, cleaned: 8 },
  { day: "Tue", reports: 19, cleaned: 14 },
  { day: "Wed", reports: 8, cleaned: 7 },
  { day: "Thu", reports: 15, cleaned: 10 },
  { day: "Fri", reports: 22, cleaned: 18 },
  { day: "Sat", reports: 16, cleaned: 12 },
  { day: "Sun", reports: 9, cleaned: 6 },
];

export const areaScores = [
  { area: "Central", score: 82 },
  { area: "North", score: 65 },
  { area: "South", score: 91 },
  { area: "East", score: 58 },
  { area: "West", score: 74 },
];

export const recentReports = [
  { id: "R001", location: "Connaught Place", time: "2 min ago", status: "pending" as const, confidence: 94 },
  { id: "R002", location: "Lajpat Nagar", time: "15 min ago", status: "cleaned" as const, confidence: 88 },
  { id: "R003", location: "Karol Bagh", time: "32 min ago", status: "alert" as const, confidence: 97 },
  { id: "R004", location: "Mayur Vihar", time: "1 hr ago", status: "pending" as const, confidence: 82 },
  { id: "R005", location: "Rohini", time: "2 hr ago", status: "pending" as const, confidence: 91 },
];
