import {
  createServerSupabaseClient,
  createServiceRoleClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export interface AdminUserContext {
  userId: string;
  email: string;
  role: "admin" | "editor";
}

export async function getAdminUser(): Promise<AdminUserContext | null> {
  if (!isSupabaseServerConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const reader = createServiceRoleClient() ?? supabase;
  const { data: profile, error: profileError } = await reader
    .from("admin_profiles")
    .select("user_id, email, role")
    .eq("user_id", user.id)
    .in("role", ["admin", "editor"])
    .maybeSingle();

  if (profileError || !profile) {
    return null;
  }

  return {
    userId: profile.user_id,
    email: profile.email,
    role: profile.role as "admin" | "editor",
  };
}
