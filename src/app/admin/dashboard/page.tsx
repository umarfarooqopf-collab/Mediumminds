"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type TabKey = "applications" | "career_applications" | "contacts";

interface TabConfig {
  key: TabKey;
  label: string;
  icon: string;
  color: string;
}

const tabs: TabConfig[] = [
  { key: "applications", label: "Applications", icon: "fas fa-file-alt", color: "#3b82f6" },
  { key: "career_applications", label: "Career Applications", icon: "fas fa-briefcase", color: "#10b981" },
  { key: "contacts", label: "Contact Messages", icon: "fas fa-envelope", color: "#f59e0b" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>("applications");
  const [data, setData] = useState<Record<string, unknown>[]>([]);
  const [counts, setCounts] = useState<Record<TabKey, number>>({ applications: 0, career_applications: 0, contacts: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  const fetchData = useCallback(async (table: TabKey) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/backend/admin_data.php?table=${table}`);
      if (res.status === 401) { router.push("/admin/login"); return; }
      const result = await res.json();
      if (result.success) {
        setData(result.data || []);
      } else {
        setError(result.message || "Failed to fetch data");
        setData([]);
      }
    } catch {
      setError("Network error. Could not fetch data.");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const fetchCounts = useCallback(async () => {
    try {
      const res = await fetch("/backend/admin_data.php?counts=true");
      if (res.status === 401) { router.push("/admin/login"); return; }
      const result = await res.json();
      if (result.success) setCounts(result.counts);
    } catch { /* silently fail */ }
  }, [router]);

  useEffect(() => { fetchCounts(); fetchData(activeTab); }, [activeTab, fetchData, fetchCounts]);

  const handleLogout = async () => {
    await fetch("/backend/admin_logout.php", { method: "POST" });
    router.push("/admin/login");
  };

  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div className="min-h-screen bg-[#0f0f11]">
      {/* Top Bar */}
      <header className="bg-[#1a1a1c] border-b border-[#262626] px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/"><img src="/logos/darklogo.png" alt="MediumMinds" className="h-8" /></Link>
            <span className="text-gray-500">|</span>
            <h1 className="text-lg font-bold text-white">Admin Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors text-sm">
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`bg-[#1a1a1c] border rounded-xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${activeTab === tab.key ? "border-[#ff5722] shadow-[0_0_15px_rgba(255,87,34,0.15)]" : "border-[#262626]"}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: tab.color + "15", color: tab.color }}>
                  <i className={tab.icon}></i>
                </div>
                <span className="text-3xl font-bold text-white">{counts[tab.key]}</span>
              </div>
              <h3 className="text-gray-400 font-medium text-sm">{tab.label}</h3>
            </button>
          ))}
        </div>

        {/* Tab Bar */}
        <div className="flex gap-2 mb-6 bg-[#1a1a1c] border border-[#262626] rounded-xl p-1.5">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab.key ? "bg-[#ff5722] text-white" : "text-gray-400 hover:text-white hover:bg-[#262626]"}`}>
              <i className={`${tab.icon} mr-2`}></i>{tab.label}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="bg-[#1a1a1c] border border-[#262626] rounded-xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <i className="fas fa-spinner fa-spin text-[#ff5722] text-2xl mr-3"></i>
              <span className="text-gray-400">Loading data...</span>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <i className="fas fa-exclamation-triangle text-yellow-500 text-3xl mb-4"></i>
              <p className="text-gray-400">{error}</p>
              <button onClick={() => fetchData(activeTab)} className="mt-4 text-[#ff5722] hover:underline text-sm">Try Again</button>
            </div>
          ) : data.length === 0 ? (
            <div className="text-center py-20">
              <i className="fas fa-inbox text-gray-600 text-4xl mb-4"></i>
              <p className="text-gray-400">No records found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#262626]">
                    {columns.map((col) => (
                      <th key={col} className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 bg-[#141416]">
                        {col.replace(/_/g, " ")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#262626]/50 hover:bg-[#262626]/30 transition-colors">
                      {columns.map((col) => (
                        <td key={col} className="px-6 py-4 text-gray-300 max-w-xs truncate" title={String(row[col] ?? "")}>
                          {String(row[col] ?? "—")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!loading && data.length > 0 && (
            <div className="px-6 py-4 border-t border-[#262626] text-sm text-gray-500">
              Showing {data.length} record{data.length !== 1 ? "s" : ""}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
