"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F9FF] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#DCE8F5] bg-white p-8 shadow-[0_20px_50px_rgba(7,59,131,0.08)]">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/logo/nexaprime-logo.png"
            alt="NexaPrime Pvt. Ltd."
            width={150}
            height={99}
            className="h-auto w-36 object-contain"
            priority
          />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0755B8]">
            Admin Console
          </span>
          <h1 className="mt-3 text-2xl font-extrabold text-[#101828]">
            Sign in to NexaPrime Admin
          </h1>
          <p className="mt-1 text-xs text-[#667085]">
            Manage products, projects, careers, inquiries, and site settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#101828]">
              Admin Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#98A2B3]" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@nexaprime.in"
                className="w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/50 py-2.5 pl-10 pr-4 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-[#101828]">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#98A2B3]" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#D0DFEF] bg-[#F5F9FF]/50 py-2.5 pl-10 pr-4 text-sm text-[#101828] outline-none focus:border-[#0755B8] focus:bg-white"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#073B83] disabled:opacity-60"
          >
            <span>{loading ? "Signing in..." : "Sign In"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div className="mt-6 rounded-xl border border-[#D4E6FA] bg-[#F5F9FF] p-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold uppercase tracking-wider text-[#0755B8]">
              Demo Credentials
            </span>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@nexaprime.in");
                setPassword("ChangeMe@123");
              }}
              className="rounded-lg bg-white border border-[#D0DFEF] px-2.5 py-1 text-[11px] font-semibold text-[#0755B8] hover:border-[#0755B8]"
            >
              Fill Demo Login
            </button>
          </div>
          <p className="mt-2 text-[#475569]">
            Email: <code className="font-mono font-semibold text-[#101828]">admin@nexaprime.in</code>
          </p>
          <p className="mt-0.5 text-[#475569]">
            Password: <code className="font-mono font-semibold text-[#101828]">ChangeMe@123</code>
          </p>
        </div>

        <div className="mt-6 border-t border-[#E5EDF5] pt-4 text-center">
          <Link href="/" className="text-xs font-semibold text-[#0755B8] hover:underline">
            &larr; Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
