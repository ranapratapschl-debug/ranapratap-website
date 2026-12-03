"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Users, FileText, Bell, LogOut, Eye, Images, Megaphone } from "lucide-react";
import HighlightsManager from "@/components/admin/HighlightsManager";
import BulletinManager from "@/components/admin/BulletinManager";

interface Enquiry {
  id: string;
  timestamp: string;
  studentName: string;
  dob: string;
  gender: string;
  applyingClass: string;
  parentName: string;
  contactNumber: string;
  whatsappNumber?: string;
  email?: string;
  previousSchool?: string;
  address: string;
  message?: string;
  status: string;
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [activeTab, setActiveTab] = useState("highlights");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admission?token=${encodeURIComponent(token)}`);
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data);
        setLoggedIn(true);
      } else {
        setError("Invalid admin token.");
      }
    } catch {
      setError("Could not connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#142B4A] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-6 sm:p-10 w-full max-w-sm shadow-xl">
          <div className="text-center mb-8">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <Image
                src="/logo-emblem.png"
                alt="School emblem"
                fill
                className="object-contain"
              />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#142B4A]">Admin Panel</h1>
            <p className="text-[#252B32]/60 text-sm mt-1">Rana Pratap Hr Sec School, Ghaziabad</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#142B4A] mb-1.5 uppercase tracking-wide">
                Admin Token
              </label>
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter admin token"
                className="w-full border border-[#142B4A]/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#E99A35]"
                required
              />
            </div>
            {error && (
              <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-3">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#142B4A] hover:bg-[#1e3a5f] text-white py-3 rounded-lg font-semibold text-sm transition-colors"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>
          <p className="text-center text-[#252B32]/40 text-xs mt-6">
            Set ADMIN_TOKEN in .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar (top bar on phones) */}
      <aside className="w-full md:w-60 bg-[#142B4A] md:min-h-screen flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="relative w-9 h-9 shrink-0">
            <Image
              src="/logo-emblem.png"
              alt="School emblem"
              fill
              className="object-contain brightness-0 invert opacity-80"
            />
          </div>
          <div>
            <div className="text-white font-bold font-serif text-xs leading-tight">RPHSS Admin</div>
            <div className="text-white/40 text-xs mt-0.5">Management Panel</div>
          </div>
        </div>
        <nav className="flex-1 p-2 md:p-4 flex md:flex-col gap-1 overflow-x-auto">
          {[
            { id: "highlights", label: "Homepage Images", Icon: Images, count: null },
            { id: "bulletin", label: "Bulletin", Icon: Megaphone, count: null },
            { id: "enquiries", label: "Enquiries", Icon: Users, count: enquiries.length },
            { id: "notices", label: "Notices", Icon: Bell, count: null },
            { id: "content", label: "Content", Icon: FileText, count: null },
          ].map(({ id, label, Icon, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === id
                  ? "bg-[#E99A35] text-white"
                  : "text-white/70 hover:bg-white/8 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4" />
                {label}
              </span>
              {count !== null && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    activeTab === id ? "bg-white/20 text-white" : "bg-white/15 text-white/80"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-2 md:p-4 border-t border-white/10">
          <button
            onClick={() => setLoggedIn(false)}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-white/60 hover:text-white text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 p-4 sm:p-8">
        {activeTab === "highlights" && <HighlightsManager token={token} />}
        {activeTab === "bulletin" && <BulletinManager token={token} />}

        {activeTab === "enquiries" && (
          <div>
            <div className="mb-6">
              <h1 className="text-[#142B4A] font-bold text-2xl font-serif">Admission Enquiries</h1>
              <p className="text-[#252B32]/60 text-sm mt-1">
                {enquiries.length} total enqu{enquiries.length !== 1 ? "iries" : "iry"} received
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { label: "Total", value: enquiries.length, color: "bg-[#142B4A]" },
                {
                  label: "New",
                  value: enquiries.filter((e) => e.status === "new").length,
                  color: "bg-[#E99A35]",
                },
                {
                  label: "This Month",
                  value: enquiries.filter(
                    (e) =>
                      new Date(e.timestamp).getMonth() === new Date().getMonth()
                  ).length,
                  color: "bg-[#315C46]",
                },
              ].map(({ label, value, color }) => (
                <div key={label} className={`${color} rounded-xl p-5 text-white`}>
                  <div className="text-2xl font-bold font-serif">{value}</div>
                  <div className="text-white/70 text-sm">{label}</div>
                </div>
              ))}
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white rounded-xl p-10 text-center border border-gray-100">
                <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400">No enquiries received yet.</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Student
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Class
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Parent
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Phone
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Date
                      </th>
                      <th className="text-left p-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="p-4 font-medium text-sm text-[#142B4A]">
                          {enq.studentName}
                          {enq.status === "new" && (
                            <span className="ml-2 w-2 h-2 rounded-full bg-[#E99A35] inline-block" />
                          )}
                        </td>
                        <td className="p-4 text-sm text-gray-600">{enq.applyingClass}</td>
                        <td className="p-4 text-sm text-gray-600">{enq.parentName}</td>
                        <td className="p-4 text-sm text-gray-600">{enq.contactNumber}</td>
                        <td className="p-4 text-xs text-gray-400">
                          {new Date(enq.timestamp).toLocaleDateString("en-IN")}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => setSelected(enq)}
                            className="flex items-center gap-1.5 text-[#E99A35] hover:text-[#c47d1c] text-xs font-medium"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "notices" && (
          <div>
            <h1 className="text-[#142B4A] font-bold text-2xl font-serif mb-4">Notices Management</h1>
            <div className="bg-white rounded-xl p-8 border border-gray-100 text-center">
              <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">
                Notice management module. Edit notices in <code className="bg-gray-100 px-2 py-0.5 rounded">lib/data.ts</code> or connect to a database for live editing.
              </p>
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div>
            <h1 className="text-[#142B4A] font-bold text-2xl font-serif mb-4">Content Management</h1>
            <div className="bg-white rounded-xl p-8 border border-gray-100 text-center">
              <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">
                Content (messages, fees, facilities) is managed via <code className="bg-gray-100 px-2 py-0.5 rounded">lib/data.ts</code>. For a full CMS, integrate with a headless CMS or database.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl font-bold text-[#142B4A]">Enquiry Details</h2>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              {Object.entries(selected)
                .filter(([k]) => k !== "id")
                .map(([key, val]) => (
                  <div key={key} className="flex gap-3 text-sm">
                    <span className="font-medium text-[#142B4A] min-w-32 capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}:
                    </span>
                    <span className="text-[#252B32]/70">{String(val) || "—"}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
