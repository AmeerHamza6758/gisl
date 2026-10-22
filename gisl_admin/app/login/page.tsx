"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    try {
      await login({ email, password });
      router.push("/");
    } catch {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white selection:bg-[#FFC107]/30 selection:text-[#0B1F44]">
      <div className="w-full lg:w-[640px] shrink-0 min-h-[420px] lg:min-h-screen bg-[#0B1F44] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative isolate overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#FFC107 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 p-2 shadow-sm">
            <Image
              src="/Logo.svg"
              alt="GISL Logo"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-montserrat font-semibold text-[22px] leading-7 text-white">
            GISL Admin
          </span>
        </div>

        <div className="my-12 lg:my-0 flex flex-col items-start gap-4 max-w-[512px] relative z-10">
          <div className="w-12 h-0.5 bg-[#FFC107]" />
          <h2 className="font-montserrat font-bold text-[30px] sm:text-[36px] leading-[38px] sm:leading-[44px] text-white">
            Manage applications, events and website content in one place.
          </h2>
          <p className="font-chivo font-normal text-[16px] sm:text-[18px] leading-7 text-white/72">
            Global Institute for Sustainable Leadership — admin access only.
          </p>
        </div>

        <div className="font-chivo font-normal text-[12px] leading-4 text-white/72 relative z-10">
          © 2026 Global Institute for Sustainable Leadership
        </div>
      </div>

      <div className="flex-1 min-h-[500px] lg:min-h-screen flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-white">
        <div className="w-full max-w-[400px] flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-montserrat font-semibold text-[28px] leading-9 text-[#0B1F44]">
              Sign in
            </h1>
            <p className="font-chivo font-normal text-[16px] leading-6 text-[#6B7280]">
              Welcome back. Sign in to the GISL admin panel.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                <span>Email</span>
                <span className="text-[#DC2626]">*</span>
              </label>
              <div className="w-full h-12 bg-white border-2 border-[#D1D5DB] rounded-xl px-4 flex items-center gap-3 focus-within:border-[#1E4FB8] transition-colors">
                <Image
                  src="/icons/mail.svg"
                  alt="Email"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@globalinstituteforsustainableleadership.org"
                  className="w-full bg-transparent font-chivo text-[15px] sm:text-[16px] text-[#0B1F44] placeholder-[#868D99] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1 font-chivo font-medium text-[14px] leading-5 text-[#0B1F44]">
                <span>Password</span>
                <span className="text-[#DC2626]">*</span>
              </label>
              <div className="w-full h-12 bg-white border-2 border-[#D1D5DB] rounded-xl px-4 flex items-center gap-3 focus-within:border-[#1E4FB8] transition-colors">
                <Image
                  src="/icons/lock.svg"
                  alt="Lock"
                  width={16}
                  height={16}
                  className="shrink-0"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full bg-transparent font-chivo text-[15px] sm:text-[16px] text-[#0B1F44] placeholder-[#868D99] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1 text-[#6B7280] hover:text-[#0B1F44] transition-colors cursor-pointer shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <Image
                    src={showPassword ? "/icons/eye-off.svg" : "/icons/eye.svg"}
                    alt="Toggle password visibility"
                    width={16}
                    height={16}
                  />
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={loading}
              showIcon={false}
              className="w-full h-12 text-[16px] font-medium"
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="font-chivo font-normal text-[12px] leading-4 text-[#6B7280]">
            Admin access only. Contact the site owner if you need an account.
          </p>
        </div>
      </div>
    </div>
  );
}
