"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, ShieldAlert, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in client-side
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (res.ok) {
          router.push("/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail("ranjan@example.com");
    setPassword("password123");
    setLoading(true);
    setError(null);
    setTimeout(async () => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "ranjan@example.com", password: "password123" }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Login failed");
        }

        router.push("/dashboard");
        router.refresh();
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="space-y-8 font-satoshi">
      {/* Headings */}
      <div className="space-y-2">
        <span className="font-mono text-[9px] font-bold text-[#ffe17c] bg-[#171e19] px-2 py-0.5 rounded uppercase tracking-widest">
          Auth.Interface.Access
        </span>
        <h2 className="text-[32px] font-bold tracking-tight font-space leading-tight text-[#171e19]">
          Client Sign In
        </h2>
        <p className="text-xs text-[#171e19]/60 font-inter font-normal">
          Manage your home construction project dashboard
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-xl border border-red-500/10 bg-red-500/5 p-4 text-xs font-medium text-red-500 font-inter">
          <ShieldAlert className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#171e19]/50 block">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-[#171e19]/30" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#171e19]/10 bg-white pl-11 pr-4 py-3 text-sm transition-all focus:border-[#171e19] focus:outline-none placeholder:text-gray-300"
              placeholder="e.g. ranjan@example.com"
              disabled={loading}
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#171e19]/50 block">
              Security Password
            </label>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-[#171e19]/30" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#171e19]/10 bg-white pl-11 pr-4 py-3 text-sm transition-all focus:border-[#171e19] focus:outline-none placeholder:text-gray-300"
              placeholder="••••••••••••"
              disabled={loading}
              required
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full rounded-xl bg-[#171e19] text-[#ffffff] font-bold hover:bg-[#ffe17c] hover:text-[#171e19] transition-all py-3 flex items-center justify-center gap-2 text-sm shadow-md mt-6 cursor-pointer"
          style={{ color: "#ffffff", height: "48px" }}
          disabled={loading}
        >
          {loading ? "Authenticating..." : "Access Dashboard"}
          {!loading && <ArrowRight className="size-4" />}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-[#171e19]/5"></div>
        <span className="flex-shrink mx-4 text-[9px] font-mono font-bold uppercase text-[#171e19]/30">
          Demo Testing Sandbox
        </span>
        <div className="flex-grow border-t border-[#171e19]/5"></div>
      </div>

      {/* Demo Quick login button */}
      <button
        type="button"
        onClick={handleDemoLogin}
        className="w-full rounded-xl border border-[#ffe17c] bg-[#ffe17c]/10 text-[#171e19] font-bold hover:bg-[#ffe17c] hover:text-[#171e19] transition-all py-3 flex items-center justify-center gap-2.5 text-xs shadow-sm cursor-pointer border-dashed"
        style={{ height: "48px" }}
        disabled={loading}
      >
        <Sparkles className="size-4.5 text-[#171e19]" />
        <span>1-Click Demo Login (Ranjan Ojha)</span>
      </button>

      {/* Toggle to Signup */}
      <div className="text-center font-inter text-xs text-[#171e19]/60">
        <span>Don't have a project profile yet? </span>
        <Link
          href="/signup"
          className="font-bold text-[#171e19] hover:underline"
        >
          Get Started ↗
        </Link>
      </div>
    </div>
  );
}
