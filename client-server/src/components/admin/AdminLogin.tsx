"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import {
  getFirebaseAuth,
  isFirebaseConfigured,
  missingFirebaseKeys,
} from "@/src/lib/firebase";
import { siteConfig } from "@/src/data/siteConfig";
import { BrandCrest } from "@/src/components/BrandCrest";
import { toast } from "sonner";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  AlertTriangle,
  Loader2,
  ShieldCheck,
} from "lucide-react";

interface AdminLoginProps {
  authError?: string | null;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ authError }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(authError || null);
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetSent(false);

    if (!isFirebaseConfigured) {
      setError("Chambers portal credentials are not configured yet.");
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Unable to initialize Chambers authentication service.");
      return;
    }

    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      toast.success("Signed in to Chambers Admin Console");
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code: string }).code)
          : "";
      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        setError("Invalid email address or password. Please verify your credentials.");
      } else if (code === "auth/too-many-requests") {
        setError("Too many failed attempts. Please wait a few minutes before retrying.");
      } else {
        setError(err instanceof Error ? err.message : "Authentication failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    setError(null);
    setResetSent(false);
    if (!email.trim()) {
      setError("Enter your registered admin email first to send a password reset link.");
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) return;

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setResetSent(true);
      toast.success("Password reset email sent", {
        description: `Check inbox for ${email.trim()}`,
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Could not send password reset email."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Top Back Link */}
        <div className="mb-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {siteConfig.firmName} Website</span>
          </Link>
        </div>

        <div className="bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] shadow-xl overflow-hidden">
          {/* Header Banner */}
          <div className="bg-black text-white px-6 py-7 text-center border-b border-neutral-800">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-black mx-auto mb-4 shadow-md">
              <BrandCrest className="w-full h-full" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B08D57] font-semibold mb-1">
              {siteConfig.firmName}
            </p>
            <h1 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white">
              Chambers Admin Console
            </h1>
            <p className="text-xs text-neutral-400 mt-1.5">
              Encrypted Chambers Portal &bull; {siteConfig.name}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Portal Keys Missing Setup Banner */}
            {!isFirebaseConfigured && (
              <div className="mb-6 p-4 bg-amber-50 border border-amber-300 rounded-md text-xs text-amber-900 space-y-2">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Portal Configuration Pending</span>
                </div>
                <p className="leading-relaxed">
                  Add your Chambers Portal environment variables to{" "}
                  <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">.env.local</code>{" "}
                  (or Vercel Environment Variables) to activate authentication and database sync:
                </p>
                <ul className="list-disc pl-4 space-y-0.5 font-mono text-[11px] text-amber-800 break-all">
                  {missingFirebaseKeys.map((key) => (
                    <li key={key}>{key}</li>
                  ))}
                </ul>
              </div>
            )}

            {(error || authError) && (
              <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded text-xs text-red-700 leading-relaxed">
                {error || authError}
              </div>
            )}

            {resetSent && (
              <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 leading-relaxed">
                Password reset link sent to <strong>{email}</strong>. Please check your inbox.
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2"
                >
                  Advocate Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={siteConfig.contact.email}
                    className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black rounded text-sm text-neutral-900 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-900"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    className="text-[11px] font-semibold text-[#B08D57] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-10 pr-10 py-3 bg-neutral-50 border border-neutral-300 focus:border-black rounded text-sm text-neutral-900 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black p-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !isFirebaseConfigured}
                className="w-full py-3.5 px-6 bg-black hover:bg-neutral-900 disabled:bg-neutral-400 text-white text-xs font-semibold uppercase tracking-widest rounded border border-[#B08D57] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
                    <span>Sign In to Admin Portal</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
