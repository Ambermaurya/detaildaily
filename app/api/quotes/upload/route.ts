import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { createServiceRoleClient } from "@/lib/supabase/server";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_UPLOAD_SIZE_BYTES,
} from "@/lib/validation/quote";

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  const rate = checkRateLimit(`upload:${ip}`, 15, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many upload attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file received." }, { status: 400 });
    }

    if (
      !ALLOWED_IMAGE_TYPES.includes(
        file.type as (typeof ALLOWED_IMAGE_TYPES)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, or AVIF images are allowed." },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Each image must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();
    if (!supabase) {
      return NextResponse.json({
        mode: "local",
        url: "",
        filename: file.name,
      });
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeExt = ["jpg", "jpeg", "png", "webp", "avif"].includes(ext)
      ? ext
      : "jpg";
    const filePath = `enquiries/${Date.now()}-${crypto.randomUUID()}.${safeExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from("vehicle-uploads")
      .upload(filePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: "Unable to upload image to storage." },
        { status: 500 }
      );
    }

    const { data: signedData, error: signedError } = await supabase.storage
      .from("vehicle-uploads")
      .createSignedUrl(filePath, 60 * 60 * 24 * 30);

    if (signedError || !signedData?.signedUrl) {
      return NextResponse.json(
        { error: "Uploaded image could not be referenced." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      mode: "storage",
      url: signedData.signedUrl,
      path: filePath,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process image upload." },
      { status: 500 }
    );
  }
}
