"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const INSIGHT_CATEGORIES = [
  "Technology",
  "Product Engineering",
  "AI & Automation",
  "Software Architecture",
  "Mobile Applications",
  "Business Digital Transformation",
  "Startup Innovation",
  "Technology Trends",
];

const emptyPost = {
  title: "",
  slug: "",
  category: "Product Engineering",
  readTime: "5 min read",
  publishedAt: new Date().toISOString().slice(0, 10),
  excerpt: "",
  contentText: "",
  isPublished: true,
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-3.5 py-2 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white";

export default function AdminInsightsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/insights");
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isNew = !editing.id;
      const url = isNew
        ? "/api/admin/insights"
        : `/api/admin/insights/${editing.id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editing,
          content: editing.contentText,
        }),
      });
      if (res.ok) {
        await load();
        setEditing(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/insights/${deleteTarget.id}`, { method: "DELETE" });
      setDeleteTarget(null);
      await load();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminShell
      title="Insights & Engineering Blog"
      subtitle="Create, edit, and publish technical articles."
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-[#667085]">
          {items.length} article{items.length === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          onClick={() => setEditing({ ...emptyPost })}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B83]"
        >
          <Plus className="h-4 w-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-8 text-sm text-[#667085]">
          Loading articles...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#BFD8F5] bg-white p-8 text-center text-sm text-[#667085]">
          No articles in MySQL yet. Click <strong>Seed Default Content</strong>{" "}
          in the sidebar or <strong>Write New Article</strong> above.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0755B8]">
                    {post.category}
                  </span>
                  <span className="text-[#667085]">{post.publishedAt}</span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#101828]">
                  {post.title}
                </h2>
                <p className="mt-2 text-xs text-[#667085]">{post.excerpt}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#F1F5F9] pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...post,
                      contentText: Array.isArray(post.content)
                        ? post.content.join("\n\n")
                        : "",
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D0DFEF] px-3 py-1.5 text-xs font-semibold text-[#0755B8]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(post)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B83]/25 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSave}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5EDF5] px-6 py-4">
              <h2 className="text-lg font-bold text-[#101828]">
                {editing.id ? "Edit Article" : "Write New Article"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#667085]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div>
                <label className="text-xs font-semibold">Title *</label>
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold">Category</label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className={inputClass}
                  >
                    {!INSIGHT_CATEGORIES.includes(editing.category) &&
                      editing.category && (
                        <option value={editing.category}>
                          {editing.category}
                        </option>
                      )}
                    {INSIGHT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold">Publish Date</label>
                  <input
                    type="date"
                    value={editing.publishedAt}
                    onChange={(e) =>
                      setEditing({ ...editing, publishedAt: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold">Excerpt</label>
                <textarea
                  rows={2}
                  value={editing.excerpt}
                  onChange={(e) =>
                    setEditing({ ...editing, excerpt: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-semibold">
                  Article Content (separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={8}
                  value={editing.contentText}
                  onChange={(e) =>
                    setEditing({ ...editing, contentText: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.isPublished)}
                  onChange={(e) =>
                    setEditing({ ...editing, isPublished: e.target.checked })
                  }
                  className="h-4 w-4 rounded"
                />
                <span>Published on /insights</span>
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#E5EDF5] px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-[#D0DFEF] px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0755B8] px-4 py-2 text-xs font-semibold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Article"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Article"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
            : ""
        }
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
