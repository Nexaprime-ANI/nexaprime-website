"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { servicesConfig } from "@/config/services";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Product Development",
    description: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setMessage(
        data.message ||
          "Thank you for reaching out. Our team will review your inquiry and get back to you."
      );
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "Product Development",
        description: "",
      });
    } catch {
      setStatus("error");
      setMessage("Unable to submit right now. Please try again shortly.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#DCE8F5] bg-white p-6 sm:p-8 shadow-sm space-y-5"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-2.5 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
          >
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-2.5 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 ..."
            className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-2.5 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
          >
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Company name"
            className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-2.5 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
        >
          Interested Product or Service *
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-2.5 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
        >
          <option value="Ajubaju Platform">Ajubaju Platform Inquiry</option>
          <option value="EMS Software">EMS Software Inquiry</option>
          {servicesConfig.map((srv) => (
            <option key={srv.slug} value={srv.name}>
              {srv.name}
            </option>
          ))}
          <option value="Careers / General">Careers / General Inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-xs font-semibold uppercase tracking-wider text-[#101828]"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={form.description}
          onChange={handleChange}
          placeholder="Tell us about your product idea, business problem, timeline, or technical goals..."
          className="mt-2 w-full rounded-lg border border-[#D0DFEF] bg-[#F5F9FF]/40 px-4 py-3 text-sm text-[#101828] outline-none transition-colors focus:border-[#0755B8] focus:bg-white"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <span>{message}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <span>{message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0755B8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#073B83] disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        <span>
          {status === "submitting" ? "Sending Inquiry..." : "Submit Project Inquiry"}
        </span>
      </button>
    </form>
  );
}
