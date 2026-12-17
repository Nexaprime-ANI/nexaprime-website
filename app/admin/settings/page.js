"use client";

import { useEffect, useState } from "react";
import { Save, CheckCircle2, AlertCircle } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-4 py-2.5 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() =>
        setMsg({ type: "error", text: "Failed to load settings." })
      );
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "", text: "" });
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: "error", text: data.error || "Failed to save." });
      } else {
        setSettings(data.settings);
        setMsg({
          type: "success",
          text: "Company settings saved and live site revalidated.",
        });
      }
    } catch {
      setMsg({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Company Settings"
      subtitle="Configure contact details, hero messaging, vision, mission, and public visibility."
    >
      {!settings ? (
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-8 text-sm text-[#667085]">
          Loading settings...
        </div>
      ) : (
        <form onSubmit={handleSave} className="max-w-4xl space-y-6">
          {msg.text && (
            <div
              className={`flex items-center gap-2.5 rounded-xl border p-4 text-sm ${
                msg.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {msg.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600" />
              )}
              <span>{msg.text}</span>
            </div>
          )}

          <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-[#101828]">
              Brand &amp; Hero Messaging
            </h2>
            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Company Tagline
              </label>
              <input
                type="text"
                value={settings.tagline || ""}
                onChange={(e) =>
                  setSettings({ ...settings, tagline: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Hero Headline
              </label>
              <input
                type="text"
                value={settings.heroHeadline || ""}
                onChange={(e) =>
                  setSettings({ ...settings, heroHeadline: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Hero Supporting Statement
              </label>
              <textarea
                rows={3}
                value={settings.heroSupporting || ""}
                onChange={(e) =>
                  setSettings({ ...settings, heroSupporting: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-[#101828]">
              Contact &amp; Location
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Primary Email
                </label>
                <input
                  type="email"
                  value={settings.email || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Careers Email
                </label>
                <input
                  type="email"
                  value={settings.careersEmail || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, careersEmail: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={settings.phone || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, phone: e.target.value })
                  }
                  placeholder="+91 ..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Working Hours
                </label>
                <input
                  type="text"
                  value={settings.workingHours || ""}
                  onChange={(e) =>
                    setSettings({ ...settings, workingHours: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Office Address Line
              </label>
              <input
                type="text"
                value={settings.addressLine || ""}
                onChange={(e) =>
                  setSettings({ ...settings, addressLine: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#101828] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings.isPhonePublic)}
                  onChange={(e) =>
                    setSettings({ ...settings, isPhonePublic: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#D0DFEF]"
                />
                <span>Display Phone Number Publicly</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#101828] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(settings.isExactAddressPublic)}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      isExactAddressPublic: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-[#D0DFEF]"
                />
                <span>Display Exact Office Address Publicly</span>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6 space-y-4">
            <h2 className="text-base font-bold text-[#101828]">
              Vision &amp; Mission
            </h2>
            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Vision
              </label>
              <textarea
                rows={2}
                value={settings.vision || ""}
                onChange={(e) =>
                  setSettings({ ...settings, vision: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#101828]">
                Mission
              </label>
              <textarea
                rows={2}
                value={settings.mission || ""}
                onChange={(e) =>
                  setSettings({ ...settings, mission: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#073B83] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Save Company Settings"}</span>
          </button>
        </form>
      )}
    </AdminShell>
  );
}
