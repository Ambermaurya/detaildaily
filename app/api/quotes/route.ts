import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";
import { quoteSubmissionSchema } from "@/lib/validation/quote";

async function notifyOwnerByEmail(payload: {
  referenceCode: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  vehicleSummary: string;
  serviceName: string;
  scope: string;
  preferredDate?: string;
  preferredTime?: string;
}) {
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.OWNER_NOTIFICATION_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "DetailDaily <onboarding@resend.dev>";

  if (!resendKey || !toEmail) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New DetailDaily Quote Request (${payload.referenceCode}) — ${payload.vehicleSummary}`,
        text: [
          `Reference: ${payload.referenceCode}`,
          `Customer: ${payload.customerName}`,
          `Email: ${payload.customerEmail}`,
          `Phone: ${payload.customerPhone}`,
          `Vehicle: ${payload.vehicleSummary}`,
          `Service: ${payload.serviceName} (${payload.scope})`,
          `Preferred Date: ${payload.preferredDate || "Not specified"}`,
          `Preferred Time: ${payload.preferredTime || "Not specified"}`,
        ].join("\n"),
      }),
    });
  } catch {
    // Email notification failure should not fail enquiry persistence
  }
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  const rate = checkRateLimit(`quote:${ip}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many quote requests from this connection. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = quoteSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check all required fields.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceCode = `DD-${Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase()}`;

  const supabase =
    createServiceRoleClient() ?? (await createServerSupabaseClient());

  if (!supabase) {
    await notifyOwnerByEmail({
      referenceCode,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone,
      vehicleSummary: `${data.vehicleYear} ${data.vehicleMake} ${data.vehicleModel} (${data.vehicleColour})`,
      serviceName: data.requestedServiceName,
      scope: data.serviceScope,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
    });

    return NextResponse.json(
      {
        referenceCode,
        mode: "local",
        message: "Quote request prepared.",
      },
      { status: 201 }
    );
  }

  try {
    const { error: insertError } = await supabase.from("quote_enquiries").insert({
      reference_code: referenceCode,
      status: "New",
      vehicle_make: data.vehicleMake,
      vehicle_model: data.vehicleModel,
      vehicle_year: data.vehicleYear,
      vehicle_type: data.vehicleType,
      vehicle_colour: data.vehicleColour,
      requested_service_slug: data.requestedServiceSlug,
      requested_service_name: data.requestedServiceName,
      service_scope: data.serviceScope,
      vehicle_condition: data.vehicleCondition,
      additional_requirements: data.additionalRequirements || null,
      uploaded_image_urls: data.uploadedImageUrls,
      preferred_date: data.preferredDate || null,
      preferred_time: data.preferredTime || null,
      appointment_notes: data.appointmentNotes || null,
      customer_name: data.customerName,
      customer_email: data.customerEmail,
      customer_phone: data.customerPhone,
      contact_preference: data.contactPreference,
      consent_given: data.consentGiven,
    });

    if (insertError) {
      return NextResponse.json(
        { error: "Unable to save your enquiry right now. Please try again." },
        { status: 500 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the database right now. Please try again." },
      { status: 500 }
    );
  }

  await notifyOwnerByEmail({
    referenceCode,
    customerName: data.customerName,
    customerEmail: data.customerEmail,
    customerPhone: data.customerPhone,
    vehicleSummary: `${data.vehicleYear} ${data.vehicleMake} ${data.vehicleModel} (${data.vehicleColour})`,
    serviceName: data.requestedServiceName,
    scope: data.serviceScope,
    preferredDate: data.preferredDate,
    preferredTime: data.preferredTime,
  });

  return NextResponse.json(
    {
      referenceCode,
      message: "Quote request received.",
    },
    { status: 201 }
  );
}
