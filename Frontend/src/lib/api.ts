const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const API_PREFIX = `${API_BASE}/api`;

export const detectGarbage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_PREFIX}/detect-garbage`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Detection failed");
  }
  return res.json();
};

export const reportGarbage = async (formData: FormData) => {
  const res = await fetch(`${API_PREFIX}/report-garbage`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Report failed");
  }
  return res.json();
};

export const getReports = async () => {
  const res = await fetch(`${API_PREFIX}/reports`);
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
};

export const getDashboard = async () => {
  const res = await fetch(`${API_PREFIX}/dashboard`);
  if (!res.ok) throw new Error("Failed to fetch dashboard");
  return res.json();
};

export const getAlerts = async () => {
  const res = await fetch(`${API_PREFIX}/alerts`);
  if (!res.ok) throw new Error("Failed to fetch alerts");
  return res.json();
};
