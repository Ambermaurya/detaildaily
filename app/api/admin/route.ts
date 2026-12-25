import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/supabase/admin-auth";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";

const ALLOWED_TABLES = new Set([
  "quote_enquiries",
  "services",
  "gallery_projects",
  "reviews",
  "blog_posts",
  "faqs",
  "business_settings",
]);

const TABLE_CACHE_TAGS: Record<string, string> = {
  business_settings: "settings",
  services: "services",
  gallery_projects: "gallery",
  reviews: "reviews",
  blog_posts: "blog",
  faqs: "faqs",
};

function revalidateTableCache(table: string) {
  const tag = TABLE_CACHE_TAGS[table];
  if (tag) {
    revalidateTag(tag, "max");
  }
}

async function getAuthorizedDb() {
  const admin = await getAdminUser();
  if (!admin) {
    return null;
  }
  return createServiceRoleClient() ?? (await createServerSupabaseClient());
}

export async function POST(request: Request) {
  const db = await getAuthorizedDb();
  if (!db) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const body = await request.json();
  const { table, data } = body as {
    table: string;
    data: Record<string, unknown>;
  };

  if (!ALLOWED_TABLES.has(table) || !data) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { data: inserted, error } = await db
    .from(table)
    .insert(data)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidateTableCache(table);
  return NextResponse.json({ data: inserted }, { status: 201 });
}

export async function PATCH(request: Request) {
  const db = await getAuthorizedDb();
  if (!db) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const body = await request.json();
  const { table, id, data } = body as {
    table: string;
    id?: string;
    data: Record<string, unknown>;
  };

  if (!ALLOWED_TABLES.has(table) || !data) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (table === "business_settings") {
    if (id) {
      const { data: updated, error } = await db
        .from(table)
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select("*")
        .single();
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      revalidateTableCache(table);
      return NextResponse.json({ data: updated });
    }

    const { data: inserted, error } = await db
      .from(table)
      .insert(data)
      .select("*")
      .single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    revalidateTableCache(table);
    return NextResponse.json({ data: inserted });
  }

  if (!id) {
    return NextResponse.json({ error: "Record ID required" }, { status: 400 });
  }

  const { data: updated, error } = await db
    .from(table)
    .update(data)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidateTableCache(table);
  return NextResponse.json({ data: updated });
}

export async function DELETE(request: Request) {
  const db = await getAuthorizedDb();
  if (!db) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table") || "";
  const id = searchParams.get("id") || "";

  if (!ALLOWED_TABLES.has(table) || !id) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { error } = await db.from(table).delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidateTableCache(table);
  return NextResponse.json({ success: true });
}
