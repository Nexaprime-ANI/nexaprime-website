"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  UploadCloud,
  FileText,
  X,
  Plus,
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldCheck,
} from "lucide-react";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi (NCT)",
  "Chandigarh",
  "Puducherry",
  "Jammu & Kashmir",
  "Ladakh",
];

const SUGGESTED_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Java",
  "AWS",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Git",
  "Figma",
  "Selenium / Playwright",
  "REST APIs",
];

const APPLYING_FOR_OPTIONS = [
  "Full-Stack Web Engineering (Next.js / React / Node.js)",
  "Mobile Application Development (React Native / Flutter)",
  "UI/UX Product Design",
  "AI & Python Automation Engineering",
  "Quality Assurance & Software Testing",
  "General Application / Other",
];

const DEPARTMENT_OPTIONS = [
  "Web & Full-Stack Engineering",
  "Mobile Engineering",
  "Product Design",
  "AI & Automation",
  "Quality Assurance",
  "Product Management & Operations",
];

const PASSING_YEARS = Array.from({ length: 24 }, (_, idx) => String(2028 - idx));
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-4 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] outline-none transition-all focus:border-[#0755B8] focus:bg-white focus:ring-2 focus:ring-[#1677E8]/15";

const labelClass =
  "block text-xs font-semibold tracking-wide text-[#101828]";

function SectionCard({ letter, title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6 sm:p-8 shadow-[0_6px_24px_rgba(7,59,131,0.04)]">
      <div className="flex items-start gap-3.5 border-b border-[#E5EDF5] pb-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FF] font-heading text-sm font-extrabold text-[#0755B8]">
          {letter}
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#101828] sm:text-xl">{title}</h2>
          <p className="mt-1 text-xs leading-relaxed text-[#667085] sm:text-sm">
            {subtitle}
          </p>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export default function CareerApplicationForm({
  initialRole = "",
  initialDepartment = "",
}) {
  const resumeInputRef = useRef(null);
  const coverLetterInputRef = useRef(null);
  const errorBannerRef = useRef(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
    country: "India",
    state: "",
    linkedinUrl: "",
    portfolioUrl: "",

    applicationType: "General Application",
    department: initialDepartment || "",
    applyingFor: initialRole || "",
    employmentType: "",
    experienceLevel: "",
    currentStatus: "",
    workMode: "",
    expectedJoiningDate: "",

    highestQualification: "",
    degreeName: "",
    specialization: "",
    college: "",
    passingYear: "",

    noticePeriod: "",
    currentCompany: "",
    currentJobTitle: "",
    expectedCtc: "",
    projectExperience: "",
    referralSource: "",

    coverLetterMode: "text",
    coverLetterText: "",

    consentAccepted: false,
  });

  useEffect(() => {
    if (initialRole || initialDepartment) {
      setForm((prev) => ({
        ...prev,
        applyingFor: initialRole || prev.applyingFor,
        department: initialDepartment || prev.department,
      }));
    }
  }, [initialRole, initialDepartment]);

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");

  const isFresher = form.experienceLevel === "Fresher (0 Years)";

  const showError = (msg) => {
    setStatus("error");
    setFeedback(msg);
    setTimeout(() => {
      errorBannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      // Reset state when switching between India and international countries
      if (name === "country" && value !== prev.country) {
        next.state = "";
      }
      // Clear experienced-only fields when switching to Fresher
      if (name === "experienceLevel" && value === "Fresher (0 Years)") {
        next.noticePeriod = "";
        next.currentCompany = "";
        next.currentJobTitle = "";
        next.expectedCtc = "";
      }
      return next;
    });
  };

  const addSkill = (rawSkill) => {
    const clean = rawSkill.trim();
    if (!clean) return;
    if (!skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      setSkills((prev) => [...prev, clean]);
    }
    setSkillInput("");
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(skillInput);
    }
  };

  const validateAndSetResume = (file) => {
    if (!file) return;
    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      showError("Resume must be a PDF file (.pdf).");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      showError("Resume file size must be 5 MB or less.");
      return;
    }
    setFeedback("");
    if (status === "error") setStatus("idle");
    setResumeFile(file);
  };

  const validateAndSetCoverLetter = (file) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    const allowed = [".pdf", ".doc", ".docx", ".txt"].some((ext) =>
      lower.endsWith(ext)
    );
    if (!allowed) {
      showError("Cover letter file must be PDF, DOC, DOCX, or TXT.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      showError("Cover letter file size must be 5 MB or less.");
      return;
    }
    setFeedback("");
    if (status === "error") setStatus("idle");
    setCoverLetterFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    validateAndSetResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      showError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      showError("Please enter a valid email address.");
      return;
    }
    if (!form.mobile.trim() || form.mobile.trim().length < 7) {
      showError("Please enter a valid mobile number.");
      return;
    }
    if (!form.city.trim() || !form.country.trim() || !form.state.trim()) {
      showError("Please complete your city, country, and state.");
      return;
    }
    if (
      !form.applicationType ||
      !form.department ||
      !form.applyingFor ||
      !form.employmentType ||
      !form.experienceLevel ||
      !form.currentStatus
    ) {
      showError("Please complete all required fields in Application Information.");
      return;
    }
    if (
      !form.highestQualification ||
      !form.college.trim() ||
      !form.passingYear
    ) {
      showError("Please complete all required fields in Educational Information.");
      return;
    }
    if (skills.length === 0) {
      showError("Please add at least one key technical skill.");
      return;
    }
    if (!resumeFile) {
      showError("Please upload your primary resume in PDF format (max 5 MB).");
      return;
    }
    if (!form.consentAccepted) {
      showError("Please accept the declaration and consent checkbox to submit.");
      return;
    }

    setStatus("submitting");

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        payload.append(key, String(val));
      });
      payload.append("skills", JSON.stringify(skills));
      payload.append("resume", resumeFile);
      if (form.coverLetterMode === "file" && coverLetterFile) {
        payload.append("coverLetterFile", coverLetterFile);
      }

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
      });
      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Please verify your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your application has been securely logged for NexaPrime recruitment review."
      );
    } catch {
      showError("Network error while submitting. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 sm:p-12 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-[#101828]">
          Application Submitted Successfully
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#667085] sm:text-base">
          {feedback}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/careers"
            className="inline-flex items-center justify-center rounded-xl bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
          >
            Back to Careers
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] hover:border-[#0755B8]"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7" noValidate>
      {status === "error" && feedback && (
        <div
          ref={errorBannerRef}
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {/* A — Personal Information */}
      <SectionCard
        letter="A"
        title="Personal Information"
        subtitle="Provide your primary contact details and location."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Aarav Sharma"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="aarav.sharma@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="mobile" className={labelClass}>
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              required
              value={form.mobile}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="city" className={labelClass}>
              Current Location (City) <span className="text-red-500">*</span>
            </label>
            <input
              id="city"
              name="city"
              type="text"
              required
              value={form.city}
              onChange={handleChange}
              placeholder="Pune"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="country" className={labelClass}>
              Country <span className="text-red-500">*</span>
            </label>
            <select
              id="country"
              name="country"
              required
              value={form.country}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United Arab Emirates">United Arab Emirates</option>
              <option value="Singapore">Singapore</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="state" className={labelClass}>
              {form.country === "India" ? "State" : "State / Province / Region"}{" "}
              <span className="text-red-500">*</span>
            </label>
            {form.country === "India" ? (
              <select
                id="state"
                name="state"
                required
                value={form.state}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select state</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="state"
                name="state"
                type="text"
                required
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state or region"
                className={inputClass}
              />
            )}
          </div>

          <div>
            <label htmlFor="linkedinUrl" className={labelClass}>
              LinkedIn Profile URL
            </label>
            <input
              id="linkedinUrl"
              name="linkedinUrl"
              type="url"
              value={form.linkedinUrl}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/username"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="portfolioUrl" className={labelClass}>
              Portfolio / GitHub URL
            </label>
            <input
              id="portfolioUrl"
              name="portfolioUrl"
              type="url"
              value={form.portfolioUrl}
              onChange={handleChange}
              placeholder="https://github.com/username"
              className={inputClass}
            />
          </div>
        </div>
      </SectionCard>

      {/* B — Application Information */}
      <SectionCard
        letter="B"
        title="Application Information"
        subtitle="Select the role, department, and work preferences you are applying for."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="applicationType" className={labelClass}>
              Job Application Type <span className="text-red-500">*</span>
            </label>
            <select
              id="applicationType"
              name="applicationType"
              required
              value={form.applicationType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="General Application">General Application</option>
              <option value="Active Opening">Active Opening</option>
            </select>
          </div>

          <div>
            <label htmlFor="department" className={labelClass}>
              Preferred Department <span className="text-red-500">*</span>
            </label>
            <select
              id="department"
              name="department"
              required
              value={form.department}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select department</option>
              {DEPARTMENT_OPTIONS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="applyingFor" className={labelClass}>
              Applying For <span className="text-red-500">*</span>
            </label>
            <select
              id="applyingFor"
              name="applyingFor"
              required
              value={form.applyingFor}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select job title</option>
              {APPLYING_FOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#667085]">
              Select an active opening or choose General Application / Other.
            </p>
          </div>

          <div>
            <label htmlFor="employmentType" className={labelClass}>
              Employment Type <span className="text-red-500">*</span>
            </label>
            <select
              id="employmentType"
              name="employmentType"
              required
              value={form.employmentType}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select employment type</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Internship">Internship</option>
              <option value="Part-Time / Contract">Part-Time / Contract</option>
            </select>
          </div>

          <div>
            <label htmlFor="experienceLevel" className={labelClass}>
              Experience Level <span className="text-red-500">*</span>
            </label>
            <select
              id="experienceLevel"
              name="experienceLevel"
              required
              value={form.experienceLevel}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select experience level</option>
              <option value="Fresher (0 Years)">Fresher (0 Years)</option>
              <option value="Junior (1-2 Years)">Junior (1-2 Years)</option>
              <option value="Mid-Level (3-5 Years)">Mid-Level (3-5 Years)</option>
              <option value="Senior (5+ Years)">Senior (5+ Years)</option>
              <option value="Lead / Architect">Lead / Architect</option>
            </select>
          </div>

          <div>
            <label htmlFor="currentStatus" className={labelClass}>
              Current Employment Status <span className="text-red-500">*</span>
            </label>
            <select
              id="currentStatus"
              name="currentStatus"
              required
              value={form.currentStatus}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select current status</option>
              <option value="Student / Recent Graduate">Student / Recent Graduate</option>
              <option value="Actively Looking">Actively Looking</option>
              <option value="Currently Employed">Currently Employed</option>
              <option value="Serving Notice Period">Serving Notice Period</option>
              <option value="Freelancing / Independent">Freelancing / Independent</option>
            </select>
          </div>

          <div>
            <label htmlFor="workMode" className={labelClass}>
              Preferred Work Mode
            </label>
            <select
              id="workMode"
              name="workMode"
              value={form.workMode}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select work mode (optional)</option>
              <option value="On-site (Kolhapur)">On-site (Kolhapur)</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="expectedJoiningDate" className={labelClass}>
              Expected Joining Date
            </label>
            <input
              id="expectedJoiningDate"
              name="expectedJoiningDate"
              type="date"
              value={form.expectedJoiningDate}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>
      </SectionCard>

      {/* C — Educational Information */}
      <SectionCard
        letter="C"
        title="Educational Information"
        subtitle="Share your highest academic qualification and institution details."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="highestQualification" className={labelClass}>
              Highest Qualification <span className="text-red-500">*</span>
            </label>
            <select
              id="highestQualification"
              name="highestQualification"
              required
              value={form.highestQualification}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select qualification</option>
              <option value="B.Tech / B.E.">B.Tech / B.E.</option>
              <option value="M.Tech / M.E.">M.Tech / M.E.</option>
              <option value="MCA">MCA</option>
              <option value="BCA">BCA</option>
              <option value="B.Sc (CS / IT)">B.Sc (CS / IT)</option>
              <option value="M.Sc (CS / IT)">M.Sc (CS / IT)</option>
              <option value="Diploma">Diploma</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="specialization" className={labelClass}>
              Specialization
            </label>
            <input
              id="specialization"
              name="specialization"
              type="text"
              value={form.specialization}
              onChange={handleChange}
              placeholder="Computer Science & Engineering"
              className={inputClass}
            />
          </div>

          {form.highestQualification === "Other" && (
            <div className="sm:col-span-2">
              <label htmlFor="degreeName" className={labelClass}>
                Degree / Course Name
              </label>
              <input
                id="degreeName"
                name="degreeName"
                type="text"
                value={form.degreeName}
                onChange={handleChange}
                placeholder="Specify your degree or course name"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label htmlFor="college" className={labelClass}>
              College / University <span className="text-red-500">*</span>
            </label>
            <input
              id="college"
              name="college"
              type="text"
              required
              value={form.college}
              onChange={handleChange}
              placeholder="Pune Institute of Computer Technology"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="passingYear" className={labelClass}>
              Passing Year <span className="text-red-500">*</span>
            </label>
            <select
              id="passingYear"
              name="passingYear"
              required
              value={form.passingYear}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select passing year</option>
              {PASSING_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>
      </SectionCard>

      {/* D — Professional Information */}
      <SectionCard
        letter="D"
        title="Professional Information"
        subtitle="Share your technical skills, projects, and work background."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {isFresher ? (
            <div className="sm:col-span-2 rounded-xl border border-[#D4E6FA] bg-[#F5F9FF] px-4 py-3 text-xs font-medium text-[#0755B8]">
              Fresher (0 Years) selected &mdash; prior company and notice period fields are automatically skipped.
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="currentCompany" className={labelClass}>
                  Current / Previous Company
                </label>
                <input
                  id="currentCompany"
                  name="currentCompany"
                  type="text"
                  value={form.currentCompany}
                  onChange={handleChange}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="currentJobTitle" className={labelClass}>
                  Current Job Title
                </label>
                <input
                  id="currentJobTitle"
                  name="currentJobTitle"
                  type="text"
                  value={form.currentJobTitle}
                  onChange={handleChange}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="noticePeriod" className={labelClass}>
                  Notice Period
                </label>
                <select
                  id="noticePeriod"
                  name="noticePeriod"
                  value={form.noticePeriod}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select notice period (optional)</option>
                  <option value="Immediate">Immediate</option>
                  <option value="15 Days">15 Days</option>
                  <option value="30 Days">30 Days</option>
                  <option value="60 Days">60 Days</option>
                  <option value="90 Days">90 Days</option>
                </select>
              </div>

              <div>
                <label htmlFor="expectedCtc" className={labelClass}>
                  Expected Compensation (Annual)
                </label>
                <input
                  id="expectedCtc"
                  name="expectedCtc"
                  type="text"
                  value={form.expectedCtc}
                  onChange={handleChange}
                  placeholder="Optional (e.g., 6 LPA)"
                  className={inputClass}
                />
              </div>
            </>
          )}

          {/* Key Technical Skills */}
          <div className="sm:col-span-2">
            <label htmlFor="skillInput" className={labelClass}>
              Key Technical Skills <span className="text-red-500">*</span>
            </label>

            {skills.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0755B8] px-3 py-1 text-xs font-semibold text-white"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="rounded-full p-0.5 hover:bg-white/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-2 flex gap-2">
              <input
                id="skillInput"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillKeyDown}
                placeholder="Add a technical skill (e.g., React, Docker, Python)"
                className="flex-1 rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-4 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] outline-none transition-all focus:border-[#0755B8] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => addSkill(skillInput)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF5FF] px-4 py-2.5 text-sm font-semibold text-[#0755B8] border border-[#D4E6FA] transition-colors hover:bg-[#0755B8] hover:text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add</span>
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {SUGGESTED_SKILLS.map((sug) => {
                const alreadyAdded = skills.some(
                  (s) => s.toLowerCase() === sug.toLowerCase()
                );
                return (
                  <button
                    key={sug}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => addSkill(sug)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      alreadyAdded
                        ? "border-[#D4E6FA] bg-[#EAF5FF] text-[#0755B8] opacity-60 cursor-default"
                        : "border-[#E5EDF5] bg-[#F5F9FF]/70 text-[#475569] hover:border-[#0755B8] hover:text-[#0755B8]"
                    }`}
                  >
                    + {sug}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[#667085]">
              Type a skill and press Enter, or click suggestions below.
            </p>
          </div>

          {/* Relevant Project Experience */}
          <div className="sm:col-span-2">
            <label htmlFor="projectExperience" className={labelClass}>
              Relevant Project Experience
            </label>
            <textarea
              id="projectExperience"
              name="projectExperience"
              rows={4}
              value={form.projectExperience}
              onChange={handleChange}
              placeholder="Briefly describe key projects, internships, or production systems you have worked on..."
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="referralSource" className={labelClass}>
              How did you hear about NexaPrime?
            </label>
            <select
              id="referralSource"
              name="referralSource"
              value={form.referralSource}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select source (optional)</option>
              <option value="NexaPrime Website">NexaPrime Website</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Employee Referral">Employee Referral</option>
              <option value="College / Campus">College / Campus</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </SectionCard>

      {/* E — Resume Upload */}
      <SectionCard
        letter="E"
        title="Resume Upload"
        subtitle="Attach your primary resume in PDF format (max 5 MB) for automated screening, plus optional cover letter."
      >
        <div className="space-y-6">
          <div>
            <label className={labelClass}>
              Upload Resume <span className="text-red-500">*</span>
            </label>
            <input
              ref={resumeInputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => validateAndSetResume(e.target.files?.[0])}
              className="hidden"
            />
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => resumeInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  resumeInputRef.current?.click();
                }
              }}
              className={`mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition-all ${
                dragActive
                  ? "border-[#0755B8] bg-[#EAF5FF]"
                  : "border-[#C7DDF6] bg-[#F5F9FF]/60 hover:border-[#1677E8] hover:bg-[#EAF5FF]/40"
              }`}
            >
              {resumeFile ? (
                <div className="flex items-center gap-3 rounded-xl border border-[#D4E6FA] bg-white px-4 py-3 shadow-xs">
                  <FileText className="h-5 w-5 text-[#0755B8]" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-[#101828]">
                      {resumeFile.name}
                    </p>
                    <p className="text-xs text-[#667085]">
                      {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB &bull; PDF
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setResumeFile(null);
                    }}
                    aria-label="Remove resume file"
                    className="ml-2 rounded-full p-1 text-[#667085] hover:bg-[#F5F9FF] hover:text-[#101828]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#0755B8]">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#667085]">
                    No file chosen
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0755B8]">
                    Click to upload or drag and drop your resume
                  </p>
                  <p className="mt-1 text-xs text-[#667085]">
                    PDF only &middot; Maximum 5 MB &middot; Required for automated resume screening
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Cover Letter (Optional) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className={labelClass}>Cover Letter (Optional)</label>
              <div className="inline-flex rounded-lg border border-[#E5EDF5] bg-[#F5F9FF] p-1">
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, coverLetterMode: "text" }))
                  }
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                    form.coverLetterMode === "text"
                      ? "bg-[#0755B8] text-white"
                      : "text-[#667085] hover:text-[#101828]"
                  }`}
                >
                  Write Text
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, coverLetterMode: "file" }))
                  }
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                    form.coverLetterMode === "file"
                      ? "bg-[#0755B8] text-white"
                      : "text-[#667085] hover:text-[#101828]"
                  }`}
                >
                  Upload File
                </button>
              </div>
            </div>

            {form.coverLetterMode === "text" ? (
              <textarea
                name="coverLetterText"
                rows={4}
                value={form.coverLetterText}
                onChange={handleChange}
                placeholder="Write a brief cover note explaining why you are a great fit for NexaPrime Pvt. Ltd..."
                className={inputClass}
              />
            ) : (
              <div className="mt-2">
                <input
                  ref={coverLetterInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => validateAndSetCoverLetter(e.target.files?.[0])}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => coverLetterInputRef.current?.click()}
                  className="flex w-full items-center justify-between rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/45 px-4 py-3 text-sm text-[#101828] hover:border-[#0755B8]"
                >
                  <span className="truncate">
                    {coverLetterFile
                      ? `${coverLetterFile.name} (${(coverLetterFile.size / (1024 * 1024)).toFixed(2)} MB)`
                      : "Choose optional cover letter file (PDF, DOC, DOCX, TXT · max 5 MB)"}
                  </span>
                  <span className="ml-3 shrink-0 rounded-lg bg-[#EAF5FF] px-3 py-1 text-xs font-semibold text-[#0755B8]">
                    Browse
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </SectionCard>

      {/* F — Declaration and Consent */}
      <SectionCard
        letter="F"
        title="Declaration and Consent"
        subtitle="Review and accept the declaration required to process your application."
      >
        <div className="rounded-xl border border-[#D4E6FA] bg-[#F5F9FF] p-4 text-xs leading-relaxed text-[#073B83] sm:text-sm italic">
          &ldquo;I confirm that the information provided in this application is
          accurate and complete. I authorize NexaPrime Pvt. Ltd. to process my
          application information and resume for recruitment and candidate
          evaluation purposes in accordance with the Privacy Policy.&rdquo;
        </div>

        <div className="mt-5">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="consentAccepted"
              checked={form.consentAccepted}
              onChange={handleChange}
              className="mt-1 h-4 w-4 rounded border-[#D0DFEF] text-[#0755B8] focus:ring-[#1677E8]"
            />
            <span className="text-sm text-[#101828]">
              <strong>Declaration &amp; Consent *</strong> &mdash; I confirm
              that all information submitted is accurate, authorize NexaPrime
              Pvt. Ltd. to process my application under the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#0755B8] hover:underline"
              >
                Privacy Policy
              </Link>
              , and agree to receive recruitment updates via my registered email
              and phone number.
            </span>
          </label>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#E5EDF5] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs text-[#667085]">
            <ShieldCheck className="h-4 w-4 text-[#20B8E8] shrink-0" />
            <span>
              By submitting, your application is securely logged for NexaPrime
              recruitment review.
            </span>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0755B8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(7,85,184,0.22)] transition-all hover:bg-[#073B83] disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            <span>
              {status === "submitting" ? "Submitting..." : "Submit Application"}
            </span>
          </button>
        </div>
      </SectionCard>
    </form>
  );
}
