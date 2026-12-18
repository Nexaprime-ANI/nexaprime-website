"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save, Eye, EyeOff } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { industriesConfig } from "@/config/industries";

const INDUSTRY_OPTIONS = [
  ...industriesConfig.map((i) => i.name),
  "Business Operations",
  "Cross-Industry Enterprise",
];

const emptyProject = {
  title: "",
  slug: "",
  category: "Digital Platforms",
  industry: "Retail & Local Commerce",
  overview: "",
  challenge: "",
  solution: "",
  highlights: [],
  outcomes: [],
  techStack: [],
  screenshots: [],
  productLink: "",
  liveUrl: "",
  isPubliclyApproved: true,
  isFeaturedOnHome: true,
  displayOrder: 0,
  seoTitle: "",
  seoDescription: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-3.5 py-2 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white";

export default function AdminPortfolioPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [inputs, setInputs] = useState({
    highlights: "",
    outcomes: "",
    techStack: "",
    screenshots: "",
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects");
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleIndustry = (indName) => {
    if (!editing) return;
    const current = String(editing.industry || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const exists = current.includes(indName);
    const next = exists
      ? current.filter((x) => x !== indName)
      : [...current, indName];
    setEditing({ ...editing, industry: next.join(", ") });
  };

  const selectedIndustries = editing
    ? String(editing.industry || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const addListItem = (field) => {
    const val = inputs[field].trim();
    if (!val || !editing) return;
    setEditing({ ...editing, [field]: [...editing[field], val] });
    setInputs((p) => ({ ...p, [field]: "" }));
  };

  const removeListItem = (field, idx) => {
    setEditing({
      ...editing,
      [field]: editing[field].filter((_, i) => i !== idx),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const isNew = !editing.id;
      const url = isNew
        ? "/api/admin/projects"
        : `/api/admin/projects/${editing.id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save project.");
        return;
      }
      await load();
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/projects/${deleteTarget.id}`, { method: "DELETE" });
      setDeleteTarget(null);
      await load();
    } finally {
      setDeleting(false);
    }
  };

  const toggleApproved = async (item) => {
    await fetch(`/api/admin/projects/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPubliclyApproved: !item.isPubliclyApproved }),
    });
    await load();
  };

  return (
    <AdminShell
      title="Projects & Case Studies"
      subtitle="Add and manage detailed portfolio projects, challenges, solutions, outcomes, and tech stacks."
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-[#667085]">
          {items.length} project{items.length === 1 ? "" : "s"} in database
        </p>
        <button
          type="button"
          onClick={() => {
            setError("");
            setEditing({ ...emptyProject });
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B83]"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-8 text-sm text-[#667085]">
          Loading projects...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#BFD8F5] bg-white p-8 text-center text-sm text-[#667085]">
          No projects in MySQL yet. Click <strong>Seed Default Content</strong> in
          the sidebar or <strong>Add New Project</strong> above.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1677E8]">
                      {item.category} &bull; {item.industry}
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-[#101828]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#667085]">/{item.slug}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleApproved(item)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.isPubliclyApproved
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.isPubliclyApproved ? (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Public
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hidden
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-sm text-[#667085]">{item.overview}</p>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#F1F5F9] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setEditing({
                      ...item,
                      highlights: Array.isArray(item.highlights)
                        ? item.highlights
                        : [],
                      outcomes: Array.isArray(item.outcomes) ? item.outcomes : [],
                      techStack: Array.isArray(item.techStack)
                        ? item.techStack
                        : [],
                      screenshots: Array.isArray(item.screenshots)
                        ? item.screenshots
                        : [],
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D0DFEF] px-3 py-1.5 text-xs font-semibold text-[#0755B8] hover:bg-[#F5F9FF]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B83]/25 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5EDF5] px-6 py-4">
              <h2 className="text-lg font-bold text-[#101828]">
                {editing.id ? `Edit Project: ${editing.title}` : "Add New Project"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-[#667085] hover:bg-[#F5F9FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    URL Slug (auto if blank)
                  </label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Category
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="Digital Platforms">Digital Platforms</option>
                    <option value="Web Applications">Web Applications</option>
                    <option value="Mobile Applications">Mobile Applications</option>
                    <option value="AI & Automation">AI &amp; Automation</option>
                    <option value="Enterprise Software">Enterprise Software</option>
                    <option value="Business Solutions">Business Solutions</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-[#101828]">
                    Industries (select one or more)
                  </label>
                  <div className="mt-2 flex flex-wrap gap-1.5 rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 p-3">
                    {INDUSTRY_OPTIONS.map((ind) => {
                      const active = selectedIndustries.includes(ind);
                      return (
                        <button
                          key={ind}
                          type="button"
                          onClick={() => toggleIndustry(ind)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#0755B8] bg-[#0755B8] text-white"
                              : "border-[#DCE8F5] bg-white text-[#475569] hover:border-[#0755B8] hover:text-[#0755B8]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {ind}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Overview
                </label>
                <textarea
                  rows={2}
                  value={editing.overview}
                  onChange={(e) =>
                    setEditing({ ...editing, overview: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  The Challenge
                </label>
                <textarea
                  rows={3}
                  value={editing.challenge}
                  onChange={(e) =>
                    setEditing({ ...editing, challenge: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Engineered Solution
                </label>
                <textarea
                  rows={3}
                  value={editing.solution}
                  onChange={(e) =>
                    setEditing({ ...editing, solution: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              {[
                { key: "highlights", label: "Key Architectural Highlights" },
                { key: "outcomes", label: "Verified Outcomes (Optional)" },
                { key: "techStack", label: "Technology Stack" },
                { key: "screenshots", label: "Screenshot Image URLs" },
              ].map((grp) => (
                <div key={grp.key}>
                  <label className="text-xs font-semibold text-[#101828]">
                    {grp.label}
                  </label>
                  <div className="mt-1.5 space-y-1.5">
                    {editing[grp.key].map((val, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-[#E5EDF5] bg-[#F5F9FF]/60 px-3 py-1.5 text-xs"
                      >
                        <span>{val}</span>
                        <button
                          type="button"
                          onClick={() => removeListItem(grp.key, idx)}
                          className="text-red-500"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={inputs[grp.key]}
                      onChange={(e) =>
                        setInputs({ ...inputs, [grp.key]: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addListItem(grp.key);
                        }
                      }}
                      placeholder={`Add item to ${grp.key}...`}
                      className="flex-1 rounded-xl border border-[#D0DFEF] px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => addListItem(grp.key)}
                      className="rounded-xl bg-[#EAF5FF] px-3 py-2 text-xs font-semibold text-[#0755B8]"
                    >
                      Add
                    </button>
                    {grp.key === "screenshots" && (
                      <label className="cursor-pointer rounded-xl border border-[#D0DFEF] bg-white px-3 py-2 text-xs font-semibold text-[#0755B8] hover:bg-[#F5F9FF]">
                        Upload
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.avif"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const fd = new FormData();
                            fd.append("file", file);
                            const res = await fetch("/api/admin/upload", {
                              method: "POST",
                              body: fd,
                            });
                            const data = await res.json();
                            if (res.ok && data.url) {
                              setEditing({
                                ...editing,
                                screenshots: [...editing.screenshots, data.url],
                              });
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Related Product / Service Path
                  </label>
                  <input
                    type="text"
                    value={editing.productLink || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, productLink: e.target.value })
                    }
                    placeholder="/products/ajubaju"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Live URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={editing.liveUrl || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, liveUrl: e.target.value })
                    }
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 text-xs font-semibold text-[#101828] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isPubliclyApproved)}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        isPubliclyApproved: e.target.checked,
                      })
                    }
                    className="h-4 w-4 rounded border-[#D0DFEF]"
                  />
                  <span>Publicly Approved</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-[#101828] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isFeaturedOnHome)}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        isFeaturedOnHome: e.target.checked,
                      })
                    }
                    className="h-4 w-4 rounded border-[#D0DFEF]"
                  />
                  <span>Featured on Homepage</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-[#E5EDF5] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-[#D0DFEF] px-4 py-2 text-xs font-semibold text-[#667085]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#073B83]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Project"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.title}"? This cannot be undone.`
            : ""
        }
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
