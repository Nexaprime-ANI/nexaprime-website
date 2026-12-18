"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save, Eye, EyeOff } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const PRODUCT_CATEGORIES = [
  "Digital Local-Business Platform",
  "Digital Platform",
  "SaaS Platform",
  "Enterprise Management Software",
  "Mobile Application",
  "Web Application",
  "AI & Automation Platform",
  "Developer & API Tool",
  "E-Commerce Platform",
];

const PRODUCT_STATUS_LABELS = [
  "Flagship Platform • In Active Development",
  "In Active Development",
  "In Development",
  "Beta / Early Access",
  "Live / Generally Available",
  "Configurable Product Showcase",
  "Internal / Private Preview",
  "Planned / Roadmap",
];

const emptyProduct = {
  name: "",
  slug: "",
  category: "Digital Platform",
  tagline: "",
  shortDescription: "",
  fullDescription: "",
  statusLabel: "In Development",
  availabilityNote: "",
  isPubliclyApproved: true,
  displayOrder: 0,
  platforms: ["Web"],
  audience: [],
  capabilities: [],
  techStack: [],
  screenshots: [],
  seoTitle: "",
  seoDescription: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-3.5 py-2 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white";

export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [tagInputs, setTagInputs] = useState({
    platforms: "",
    audience: "",
    techStack: "",
    screenshotUrl: "",
    capTitle: "",
    capDesc: "",
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setError("");
    setEditing({ ...emptyProduct });
  };

  const openEdit = (item) => {
    setError("");
    setEditing({
      ...item,
      platforms: Array.isArray(item.platforms) ? item.platforms : [],
      audience: Array.isArray(item.audience) ? item.audience : [],
      capabilities: Array.isArray(item.capabilities) ? item.capabilities : [],
      techStack: Array.isArray(item.techStack) ? item.techStack : [],
      screenshots: Array.isArray(item.screenshots) ? item.screenshots : [],
    });
  };

  const addTag = (field, value) => {
    const clean = value.trim();
    if (!clean || !editing) return;
    if (!editing[field].includes(clean)) {
      setEditing({ ...editing, [field]: [...editing[field], clean] });
    }
    setTagInputs((p) => ({ ...p, [field]: "" }));
  };

  const removeTag = (field, val) => {
    setEditing({
      ...editing,
      [field]: editing[field].filter((x) => x !== val),
    });
  };

  const addCapability = () => {
    if (!tagInputs.capTitle.trim()) return;
    setEditing({
      ...editing,
      capabilities: [
        ...editing.capabilities,
        {
          title: tagInputs.capTitle.trim(),
          description: tagInputs.capDesc.trim(),
          visible: true,
        },
      ],
    });
    setTagInputs((p) => ({ ...p, capTitle: "", capDesc: "" }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const isNew = !editing.id;
      const url = isNew
        ? "/api/admin/products"
        : `/api/admin/products/${editing.id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save product.");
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
      await fetch(`/api/admin/products/${deleteTarget.id}`, { method: "DELETE" });
      setDeleteTarget(null);
      await load();
    } finally {
      setDeleting(false);
    }
  };

  const toggleApproved = async (item) => {
    await fetch(`/api/admin/products/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPubliclyApproved: !item.isPubliclyApproved }),
    });
    await load();
  };

  return (
    <AdminShell
      title="Products Manager"
      subtitle="Add and manage NexaPrime products, capabilities, platforms, screenshots, and SEO."
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-[#667085]">
          {items.length} product{items.length === 1 ? "" : "s"} in database
        </p>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B83]"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-8 text-sm text-[#667085]">
          Loading products...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#BFD8F5] bg-white p-8 text-center text-sm text-[#667085]">
          No products in MySQL yet. Click <strong>Seed Default Content</strong> in
          the sidebar or <strong>Add New Product</strong> above.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1677E8]">
                      {item.category}
                    </span>
                    <h2 className="mt-1 text-xl font-bold text-[#101828]">
                      {item.name}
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

                <p className="mt-3 text-sm text-[#667085]">
                  {item.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(Array.isArray(item.platforms) ? item.platforms : []).map(
                    (p) => (
                      <span
                        key={p}
                        className="rounded-md bg-[#EAF5FF] px-2 py-0.5 text-[11px] font-semibold text-[#0755B8]"
                      >
                        {p}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#F1F5F9] pt-4">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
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

      {/* Product Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B83]/25 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5EDF5] px-6 py-4">
              <h2 className="text-lg font-bold text-[#101828]">
                {editing.id ? `Edit Product: ${editing.name}` : "Add New Product"}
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
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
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
                    placeholder="ajubaju"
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
                    {!PRODUCT_CATEGORIES.includes(editing.category) &&
                      editing.category && (
                        <option value={editing.category}>
                          {editing.category}
                        </option>
                      )}
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Status Label
                  </label>
                  <select
                    value={editing.statusLabel}
                    onChange={(e) =>
                      setEditing({ ...editing, statusLabel: e.target.value })
                    }
                    className={inputClass}
                  >
                    {!PRODUCT_STATUS_LABELS.includes(editing.statusLabel) &&
                      editing.statusLabel && (
                        <option value={editing.statusLabel}>
                          {editing.statusLabel}
                        </option>
                      )}
                    {PRODUCT_STATUS_LABELS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Tagline
                </label>
                <input
                  type="text"
                  value={editing.tagline}
                  onChange={(e) =>
                    setEditing({ ...editing, tagline: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Full Description
                </label>
                <textarea
                  rows={3}
                  value={editing.fullDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, fullDescription: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Availability Note
                </label>
                <input
                  type="text"
                  value={editing.availabilityNote}
                  onChange={(e) =>
                    setEditing({ ...editing, availabilityNote: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              {/* Platforms / Audience / TechStack */}
              {[
                { key: "platforms", label: "Platforms (e.g., Android, iOS, Web)" },
                { key: "audience", label: "Target Audience" },
                { key: "techStack", label: "Architecture / Tech Stack" },
              ].map((grp) => (
                <div key={grp.key}>
                  <label className="text-xs font-semibold text-[#101828]">
                    {grp.label}
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {editing[grp.key].map((val) => (
                      <span
                        key={val}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EAF5FF] px-2.5 py-1 text-xs font-semibold text-[#0755B8]"
                      >
                        {val}
                        <button
                          type="button"
                          onClick={() => removeTag(grp.key, val)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={tagInputs[grp.key]}
                      onChange={(e) =>
                        setTagInputs({ ...tagInputs, [grp.key]: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag(grp.key, tagInputs[grp.key]);
                        }
                      }}
                      placeholder={`Add ${grp.key}...`}
                      className="flex-1 rounded-xl border border-[#D0DFEF] px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => addTag(grp.key, tagInputs[grp.key])}
                      className="rounded-xl bg-[#EAF5FF] px-3 py-2 text-xs font-semibold text-[#0755B8]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}

              {/* Capabilities Builder */}
              <div className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
                  Product Capabilities
                </p>
                {editing.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E5EDF5] bg-white p-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#101828]">
                        {cap.title}
                      </p>
                      <p className="text-[11px] text-[#667085]">
                        {cap.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          capabilities: editing.capabilities.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={tagInputs.capTitle}
                    onChange={(e) =>
                      setTagInputs({ ...tagInputs, capTitle: e.target.value })
                    }
                    placeholder="Capability title"
                    className="rounded-lg border border-[#D0DFEF] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={tagInputs.capDesc}
                    onChange={(e) =>
                      setTagInputs({ ...tagInputs, capDesc: e.target.value })
                    }
                    placeholder="Capability description"
                    className="rounded-lg border border-[#D0DFEF] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={addCapability}
                  className="rounded-lg bg-[#0755B8] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  + Add Capability
                </button>
              </div>

              {/* Screenshots URLs */}
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  Screenshot Image URLs
                </label>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {editing.screenshots.map((url) => (
                    <span
                      key={url}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#F5F9FF] border border-[#D0DFEF] px-2.5 py-1 text-xs"
                    >
                      {url}
                      <button
                        type="button"
                        onClick={() => removeTag("screenshots", url)}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={tagInputs.screenshotUrl}
                    onChange={(e) =>
                      setTagInputs({ ...tagInputs, screenshotUrl: e.target.value })
                    }
                    placeholder="/product-screenshots/ajubaju-home.png"
                    className="flex-1 rounded-xl border border-[#D0DFEF] px-3 py-2 text-xs"
                  />
                    <button
                      type="button"
                      onClick={() => {
                        addTag("screenshots", tagInputs.screenshotUrl);
                        setTagInputs((p) => ({ ...p, screenshotUrl: "" }));
                      }}
                      className="rounded-xl bg-[#EAF5FF] px-3 py-2 text-xs font-semibold text-[#0755B8]"
                    >
                      Add
                    </button>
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
                            addTag("screenshots", data.url);
                          }
                        }}
                      />
                    </label>
                  </div>
              </div>

              {/* SEO & Visibility */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={editing.seoTitle || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, seoTitle: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#101828]">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editing.displayOrder || 0}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        displayOrder: Number(e.target.value),
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#101828]">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={editing.seoDescription || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, seoDescription: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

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
                <span>Publicly Approved (Visible on website &amp; sitemap)</span>
              </label>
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
                <span>{saving ? "Saving..." : "Save Product"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Product"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.name}"? This cannot be undone.`
            : ""
        }
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
