"use client";

import { useEffect, useState } from "react";
import { X, Save, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const STATUSES = ["All", "New", "In Review", "Replied", "Archived"];

export default function AdminInquiriesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries");
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${selected.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: selected.status,
          notes: selected.notes,
        }),
      });
      if (res.ok) {
        await load();
        setSelected(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/inquiries/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (selected?.id === deleteTarget.id) {
        setSelected(null);
      }
      setDeleteTarget(null);
      await load();
    } finally {
      setDeleting(false);
    }
  };

  const filtered =
    filter === "All" ? items : items.filter((i) => i.status === filter);

  return (
    <AdminShell
      title="Contact Inquiries"
      subtitle="Review and manage incoming project inquiries from /contact."
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
              filter === st
                ? "bg-[#0755B8] text-white"
                : "border border-[#E5EDF5] bg-white text-[#667085] hover:text-[#101828]"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white">
        {loading ? (
          <div className="p-8 text-sm text-[#667085]">Loading inquiries...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-sm text-[#667085]">
            No contact inquiries found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5EDF5] bg-[#F5F9FF] text-xs uppercase text-[#667085]">
                <tr>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Service / Product</th>
                  <th className="px-5 py-3.5">Company</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F5F9FF]/50">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[#101828]">{item.name}</p>
                      <p className="text-xs text-[#667085]">{item.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-[#0755B8]">
                      {item.service}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#667085]">
                      {item.company || "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-[#EAF5FF] px-2.5 py-1 text-[11px] font-semibold text-[#0755B8]">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        className="text-xs font-bold text-[#0755B8] hover:underline"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slide-over Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#073B83]/20 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5EDF5] px-6 py-4">
              <h2 className="text-lg font-bold text-[#101828]">
                Inquiry Details
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#667085] hover:bg-[#F5F9FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6 text-sm">
              <div>
                <p className="text-xs font-bold uppercase text-[#667085]">From</p>
                <p className="mt-1 font-semibold text-[#101828]">
                  {selected.name} ({selected.email})
                </p>
                {selected.phone && (
                  <p className="text-xs text-[#667085]">Phone: {selected.phone}</p>
                )}
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#667085]">
                  Interested In
                </p>
                <p className="mt-1 font-medium text-[#0755B8]">
                  {selected.service}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#667085]">
                  Description
                </p>
                <p className="mt-1 rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-3.5 text-xs leading-relaxed text-[#101828]">
                  {selected.description}
                </p>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#667085]">
                  Status
                </label>
                <select
                  value={selected.status}
                  onChange={(e) =>
                    setSelected({ ...selected, status: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#D0DFEF] px-3.5 py-2.5 text-sm"
                >
                  {STATUSES.filter((s) => s !== "All").map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-[#667085]">
                  Internal Notes
                </label>
                <textarea
                  rows={4}
                  value={selected.notes || ""}
                  onChange={(e) =>
                    setSelected({ ...selected, notes: e.target.value })
                  }
                  placeholder="Add follow-up notes..."
                  className="mt-1.5 w-full rounded-xl border border-[#D0DFEF] p-3 text-sm"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 border-t border-[#E5EDF5] px-6 py-4">
              <button
                type="button"
                onClick={() => setDeleteTarget(selected)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </button>
              <button
                type="button"
                onClick={handleUpdate}
                disabled={saving}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete the inquiry from "${deleteTarget.name}"? This action cannot be undone.`
            : ""
        }
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </AdminShell>
  );
}
