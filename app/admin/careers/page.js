"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";

const APP_STATUSES = ["New", "Shortlisted", "Interview", "Offer", "Rejected"];

const DEPARTMENT_OPTIONS = ["Development", "UI/UX", "DevOps", "HR"];
const EMPLOYMENT_TYPE_OPTIONS = [
  "Full-Time",
  "Part-Time",
  "Internship",
  "Contract / Freelance",
];
const EXPERIENCE_LEVEL_OPTIONS = [
  "Fresher (0 Years)",
  "0-1 Years",
  "1-3 Years",
  "3-5 Years",
  "5+ Years",
  "Lead / Architect",
];

const emptyJob = {
  title: "",
  department: "Development",
  location: "Kolhapur, Maharashtra, India",
  employmentType: "Full-Time",
  experienceLevel: "1-3 Years",
  description: "",
  isPublished: true,
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-3.5 py-2 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white";

export default function AdminCareersPage() {
  const [tab, setTab] = useState("applications");
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [jRes, aRes] = await Promise.all([
        fetch("/api/admin/jobs"),
        fetch("/api/admin/applications"),
      ]);
      const [jData, aData] = await Promise.all([jRes.json(), aRes.json()]);
      setJobs(Array.isArray(jData.items) ? jData.items : []);
      setApps(Array.isArray(aData.items) ? aData.items : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveJob = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isNew = !editingJob.id;
      const url = isNew ? "/api/admin/jobs" : `/api/admin/jobs/${editingJob.id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingJob),
      });
      if (res.ok) {
        await load();
        setEditingJob(null);
      }
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteJob = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/jobs/${deleteTarget.id}`, { method: "DELETE" });
      setDeleteTarget(null);
      await load();
    } finally {
      setDeleting(false);
    }
  };

  const updateApp = async () => {
    if (!selectedApp) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/applications/${selectedApp.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: selectedApp.status,
          notes: selectedApp.notes,
        }),
      });
      if (res.ok) {
        await load();
        setSelectedApp(null);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Careers & Applications"
      subtitle="Manage published job openings and review candidate applications."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-[#E5EDF5] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab("applications")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${
              tab === "applications"
                ? "bg-[#0755B8] text-white"
                : "text-[#667085]"
            }`}
          >
            Candidate Applications ({apps.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("jobs")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${
              tab === "jobs" ? "bg-[#0755B8] text-white" : "text-[#667085]"
            }`}
          >
            Job Openings ({jobs.length})
          </button>
        </div>

        {tab === "jobs" && (
          <button
            type="button"
            onClick={() => setEditingJob({ ...emptyJob })}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B83]"
          >
            <Plus className="h-4 w-4" />
            <span>Post Job Opening</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-8 text-sm text-[#667085]">
          Loading...
        </div>
      ) : tab === "applications" ? (
        <div className="overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white">
          {apps.length === 0 ? (
            <div className="p-8 text-sm text-[#667085]">
              No candidate applications recorded in MySQL yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E5EDF5] bg-[#F5F9FF] text-xs uppercase text-[#667085]">
                  <tr>
                    <th className="px-5 py-3.5">Candidate</th>
                    <th className="px-5 py-3.5">Applying For</th>
                    <th className="px-5 py-3.5">Experience</th>
                    <th className="px-5 py-3.5">Location</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {apps.map((app) => (
                    <tr key={app.id} className="hover:bg-[#F5F9FF]/50">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-[#101828]">
                          {app.fullName}
                        </p>
                        <p className="text-xs text-[#667085]">{app.email}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-medium text-[#0755B8]">
                        {app.applyingFor}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#667085]">
                        {app.experienceLevel}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#667085]">
                        {app.location}, {app.state}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full bg-[#EAF5FF] px-2.5 py-1 text-[11px] font-semibold text-[#0755B8]">
                          {app.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          className="text-xs font-bold text-[#0755B8] hover:underline"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {jobs.length === 0 ? (
            <div className="md:col-span-2 rounded-2xl border border-dashed border-[#BFD8F5] bg-white p-8 text-center text-sm text-[#667085]">
              No published job openings. Click <strong>Post Job Opening</strong>{" "}
              to add one.
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-[#1677E8]">
                        {job.department}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-[#101828]">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#667085]">
                        {job.location} &bull; {job.employmentType} &bull;{" "}
                        {job.experienceLevel}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        job.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {job.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                  {job.description && (
                    <p className="mt-3 text-xs leading-relaxed text-[#667085]">
                      {job.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex justify-end gap-2 border-t border-[#F1F5F9] pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingJob(job)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D0DFEF] px-3 py-1.5 text-xs font-semibold text-[#0755B8]"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(job)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Job Editor Modal */}
      {editingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B83]/25 p-4 backdrop-blur-xs">
          <form
            onSubmit={saveJob}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E5EDF5] pb-3">
              <h2 className="text-lg font-bold text-[#101828]">
                {editingJob.id ? "Edit Job Opening" : "Post New Job Opening"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingJob(null)}
                className="text-[#667085]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="text-xs font-semibold">Job Title *</label>
              <input
                type="text"
                required
                value={editingJob.title}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, title: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold">Department</label>
                <select
                  value={editingJob.department}
                  onChange={(e) =>
                    setEditingJob({ ...editingJob, department: e.target.value })
                  }
                  className={inputClass}
                >
                  {!DEPARTMENT_OPTIONS.includes(editingJob.department) &&
                    editingJob.department && (
                      <option value={editingJob.department}>
                        {editingJob.department}
                      </option>
                    )}
                  {DEPARTMENT_OPTIONS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold">Location</label>
                <input
                  type="text"
                  value={editingJob.location}
                  onChange={(e) =>
                    setEditingJob({ ...editingJob, location: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Employment Type</label>
                <select
                  value={editingJob.employmentType}
                  onChange={(e) =>
                    setEditingJob({
                      ...editingJob,
                      employmentType: e.target.value,
                    })
                  }
                  className={inputClass}
                >
                  {!EMPLOYMENT_TYPE_OPTIONS.includes(editingJob.employmentType) &&
                    editingJob.employmentType && (
                      <option value={editingJob.employmentType}>
                        {editingJob.employmentType}
                      </option>
                    )}
                  {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold">Experience Level</label>
                <select
                  value={editingJob.experienceLevel}
                  onChange={(e) =>
                    setEditingJob({
                      ...editingJob,
                      experienceLevel: e.target.value,
                    })
                  }
                  className={inputClass}
                >
                  {!EXPERIENCE_LEVEL_OPTIONS.includes(editingJob.experienceLevel) &&
                    editingJob.experienceLevel && (
                      <option value={editingJob.experienceLevel}>
                        {editingJob.experienceLevel}
                      </option>
                    )}
                  {EXPERIENCE_LEVEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold">Role Summary</label>
              <textarea
                rows={3}
                value={editingJob.description || ""}
                onChange={(e) =>
                  setEditingJob({ ...editingJob, description: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editingJob.isPublished)}
                onChange={(e) =>
                  setEditingJob({
                    ...editingJob,
                    isPublished: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded"
              />
              <span>Publish on /careers page</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingJob(null)}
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
                <span>{saving ? "Saving..." : "Save Job"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Candidate Review Drawer */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#073B83]/20 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5EDF5] px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-[#101828]">
                  {selectedApp.fullName}
                </h2>
                <p className="text-xs text-[#667085]">
                  {selectedApp.applicationId || "Candidate Application"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="rounded-lg p-1.5 text-[#667085]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/60 p-4">
                <div>
                  <span className="font-bold text-[#667085]">Email:</span>
                  <p className="font-semibold text-[#101828]">
                    {selectedApp.email}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#667085]">Mobile:</span>
                  <p className="font-semibold text-[#101828]">
                    {selectedApp.mobile}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#667085]">Position:</span>
                  <p className="font-semibold text-[#0755B8]">
                    {selectedApp.applyingFor}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#667085]">Experience:</span>
                  <p className="font-semibold text-[#101828]">
                    {selectedApp.experienceLevel}
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#667085]">Education:</span>
                  <p className="font-semibold text-[#101828]">
                    {selectedApp.highestQualification} ({selectedApp.passingYear})
                  </p>
                </div>
                <div>
                  <span className="font-bold text-[#667085]">College:</span>
                  <p className="font-semibold text-[#101828]">
                    {selectedApp.college}
                  </p>
                </div>
              </div>

              <div>
                <span className="font-bold uppercase text-[#667085]">Skills</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {(Array.isArray(selectedApp.skills)
                    ? selectedApp.skills
                    : []
                  ).map((sk) => (
                    <span
                      key={sk}
                      className="rounded-md bg-[#EAF5FF] px-2.5 py-1 font-semibold text-[#0755B8]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {selectedApp.projectExperience && (
                <div>
                  <span className="font-bold uppercase text-[#667085]">
                    Project Experience
                  </span>
                  <p className="mt-1 rounded-xl border border-[#E5EDF5] p-3 leading-relaxed text-[#101828]">
                    {selectedApp.projectExperience}
                  </p>
                </div>
              )}

              {selectedApp.resumePath && (
                <div>
                  <a
                    href={`/api/admin/applications/${selectedApp.id}/resume`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D0DFEF] bg-[#F5F9FF] px-4 py-2 text-xs font-semibold text-[#0755B8] hover:border-[#0755B8]"
                  >
                    <span>View / Download Resume ({selectedApp.resumeFileName || "PDF"})</span>
                  </a>
                </div>
              )}

              <div>
                <label className="font-bold uppercase text-[#667085]">
                  Recruitment Status
                </label>
                <select
                  value={selectedApp.status}
                  onChange={(e) =>
                    setSelectedApp({ ...selectedApp, status: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#D0DFEF] px-3 py-2 text-sm"
                >
                  {APP_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold uppercase text-[#667085]">
                  Recruiter Notes
                </label>
                <textarea
                  rows={3}
                  value={selectedApp.notes || ""}
                  onChange={(e) =>
                    setSelectedApp({ ...selectedApp, notes: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#D0DFEF] p-3 text-sm"
                />
              </div>
            </div>
            <div className="border-t border-[#E5EDF5] px-6 py-4">
              <button
                type="button"
                onClick={updateApp}
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Update Application"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Job Opening"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
            : ""
        }
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDeleteJob}
      />
    </AdminShell>
  );
}
