"use client";

import { AlertCircle, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      setError(
        "Supabase environment variables are not configured yet in .env.local."
      );
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Failed to authenticate. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-lg border border-[#2A2A2A] bg-[#111111] p-8">
        <div className="flex flex-col items-center text-center mb-8">
          <BrandLogo />
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] bg-[#191919] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#D5D5D5]">
            <Lock className="h-3 w-3" />
            Studio Admin Access
          </div>
        </div>

        {!configured && (
          <div className="mb-6 rounded-[6px] border border-[#2A2A2A] bg-[#191919] p-4 text-xs text-[#D5D5D5] leading-relaxed">
            Configure <code className="text-white">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code className="text-white">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
            <code className="text-white">SUPABASE_SERVICE_ROLE_KEY</code> in{" "}
            <code className="text-white">.env.local</code>, run{" "}
            <code className="text-white">supabase/schema.sql</code>, and add your
            user to <code className="text-white">admin_profiles</code>.
          </div>
        )}

        {error && (
          <div className="mb-5 flex items-start gap-2.5 rounded-[6px] border border-red-500/40 bg-red-950/30 p-3.5 text-xs text-red-200">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@detaildaily.co.uk"
              className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                SIGNING IN...
              </>
            ) : (
              "SIGN IN TO DASHBOARD"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-[#A6A6A6] hover:text-white transition-colors"
          >
            Return to DetailDaily website
          </Link>
        </div>
      </div>
    </div>
  );
}
