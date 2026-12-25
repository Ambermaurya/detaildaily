"use client";

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DEFAULT_BUSINESS_SETTINGS } from "@/lib/data/defaults";
import type { ServiceItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_UPLOAD_FILES,
  MAX_UPLOAD_SIZE_BYTES,
} from "@/lib/validation/quote";

interface QuoteWizardProps {
  services: ServiceItem[];
  initialServiceSlug?: string;
}

interface UploadedPhoto {
  id: string;
  previewUrl: string;
  uploadedUrl: string;
  name: string;
  uploading: boolean;
  localAttached?: boolean;
  error?: string;
}

const STEPS = [
  { id: 1, title: "Vehicle Details" },
  { id: 2, title: "Service Requirements" },
  { id: 3, title: "Vehicle Photographs" },
  { id: 4, title: "Preferred Appointment" },
  { id: 5, title: "Customer Details" },
];

const VEHICLE_TYPES = [
  "Hatchback",
  "Saloon",
  "Estate",
  "Coupe",
  "SUV / 4x4",
  "Performance / Sports",
  "Classic Vehicle",
  "Van / Other",
];

const VEHICLE_CONDITIONS = [
  "Well-maintained / Light road film",
  "Everyday wear & tear",
  "Heavy dirt, mud, or interior staining",
  "Swirl marks or dull paintwork",
  "New vehicle delivery",
];

export function QuoteWizard({
  services,
  initialServiceSlug,
}: QuoteWizardProps) {
  const matchedService =
    services.find((s) => s.slug === initialServiceSlug) ?? services[0];

  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submissionMode, setSubmissionMode] = useState<"cloud" | "local">("cloud");
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Step 1
  const [vehicleMake, setVehicleMake] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleColour, setVehicleColour] = useState("");

  // Step 2
  const [serviceSlug, setServiceSlug] = useState(matchedService?.slug ?? "");
  const [serviceScope, setServiceScope] = useState<
    "Interior" | "Exterior" | "Both"
  >("Both");
  const [vehicleCondition, setVehicleCondition] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  // Step 3
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // Step 4
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (09:00 – 12:00)");
  const [appointmentNotes, setAppointmentNotes] = useState("");

  // Step 5
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [contactPreference, setContactPreference] = useState<
    "Email" | "Phone" | "WhatsApp" | "Either"
  >("Email");
  const [consentGiven, setConsentGiven] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const selectedServiceObj = services.find((s) => s.slug === serviceSlug);

  const validateCurrentStep = (): boolean => {
    setError(null);
    if (step === 1) {
      if (!vehicleMake.trim()) {
        setError("Please enter your vehicle make.");
        return false;
      }
      if (!vehicleModel.trim()) {
        setError("Please enter your vehicle model.");
        return false;
      }
      if (!/^(19|20)\d{2}$/.test(vehicleYear.trim())) {
        setError("Please enter a valid 4-digit year (e.g. 2022).");
        return false;
      }
      if (!vehicleType) {
        setError("Please select a vehicle type.");
        return false;
      }
      if (!vehicleColour.trim()) {
        setError("Please enter your vehicle colour.");
        return false;
      }
    }

    if (step === 2) {
      if (!serviceSlug || !selectedServiceObj) {
        setError("Please select a service.");
        return false;
      }
      if (!vehicleCondition) {
        setError("Please select the current vehicle condition.");
        return false;
      }
    }

    if (step === 3) {
      if (photos.some((p) => p.uploading)) {
        setError("Please wait for your selected photos to finish uploading.");
        return false;
      }
    }

    if (step === 5) {
      if (customerName.trim().length < 2) {
        setError("Please enter your full name.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
        setError("Please enter a valid email address.");
        return false;
      }
      if (customerPhone.trim().length < 7) {
        setError("Please enter a valid phone number.");
        return false;
      }
      if (!consentGiven) {
        setError("Please confirm consent so DetailDaily can respond to your enquiry.");
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadNotice(null);
    setError(null);

    const remainingSlots = MAX_UPLOAD_FILES - photos.length;
    if (remainingSlots <= 0) {
      setError(`Maximum of ${MAX_UPLOAD_FILES} vehicle photos allowed.`);
      return;
    }

    const incoming = Array.from(files).slice(0, remainingSlots);

    for (const file of incoming) {
      if (
        !ALLOWED_IMAGE_TYPES.includes(
          file.type as (typeof ALLOWED_IMAGE_TYPES)[number]
        )
      ) {
        setError(
          `${file.name}: Only JPG, PNG, WEBP, or AVIF images are accepted.`
        );
        continue;
      }

      if (file.size > MAX_UPLOAD_SIZE_BYTES) {
        setError(`${file.name}: Exceeds the 5 MB per-image limit.`);
        continue;
      }

      const id = crypto.randomUUID();
      const previewUrl = URL.createObjectURL(file);

      setPhotos((prev) => [
        ...prev,
        {
          id,
          previewUrl,
          uploadedUrl: "",
          name: file.name,
          uploading: true,
        },
      ]);

      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/quotes/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (!res.ok) {
          setPhotos((prev) =>
            prev.map((p) =>
              p.id === id
                ? {
                    ...p,
                    uploading: false,
                    error: data.error || "Upload failed",
                  }
                : p
            )
          );
        } else if (data.mode === "local" || !data.url) {
          setPhotos((prev) =>
            prev.map((p) =>
              p.id === id
                ? { ...p, uploading: false, uploadedUrl: "", localAttached: true }
                : p
            )
          );
          setUploadNotice(
            "Photo preview attached locally. You can copy your complete enquiry summary at the end to share via Instagram or email."
          );
        } else {
          setPhotos((prev) =>
            prev.map((p) =>
              p.id === id
                ? { ...p, uploading: false, uploadedUrl: data.url }
                : p
            )
          );
        }
      } catch {
        setPhotos((prev) =>
          prev.map((p) =>
            p.id === id
              ? { ...p, uploading: false, error: "Network error during upload" }
              : p
          )
        );
      }
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleMake,
          vehicleModel,
          vehicleYear,
          vehicleType,
          vehicleColour,
          requestedServiceSlug: serviceSlug,
          requestedServiceName: selectedServiceObj?.name || serviceSlug,
          serviceScope,
          vehicleCondition,
          additionalRequirements,
          uploadedImageUrls: photos
            .map((p) => p.uploadedUrl)
            .filter((url) => Boolean(url)),
          preferredDate,
          preferredTime,
          appointmentNotes,
          customerName,
          customerEmail,
          customerPhone,
          contactPreference,
          consentGiven,
          website: websiteHoneypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit quote request.");
        setSubmitting(false);
        return;
      }

      const mode: "cloud" | "local" = data.mode === "local" ? "local" : "cloud";
      setSubmissionMode(mode);
      setSubmittedRef(data.referenceCode);

      try {
        const stored = JSON.parse(
          window.localStorage.getItem("dd_quote_requests") || "[]"
        ) as unknown[];
        stored.unshift({
          referenceCode: data.referenceCode,
          createdAt: new Date().toISOString(),
          vehicle: `${vehicleYear} ${vehicleMake} ${vehicleModel} (${vehicleColour})`,
          service: selectedServiceObj?.name || serviceSlug,
          scope: serviceScope,
          customerName,
          customerEmail,
          customerPhone,
          preferredDate,
          preferredTime,
        });
        window.localStorage.setItem(
          "dd_quote_requests",
          JSON.stringify(stored.slice(0, 15))
        );
      } catch {
        // Ignore storage quota / privacy mode errors
      }
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const buildSummaryText = () =>
    [
      `DetailDaily Quote Enquiry (${submittedRef})`,
      `Vehicle: ${vehicleYear} ${vehicleMake} ${vehicleModel} (${vehicleType}, ${vehicleColour})`,
      `Service: ${selectedServiceObj?.name || serviceSlug} — ${serviceScope}`,
      `Condition: ${vehicleCondition}`,
      additionalRequirements ? `Notes: ${additionalRequirements}` : null,
      preferredDate || preferredTime
        ? `Preferred Slot: ${preferredDate || "Flexible"} · ${preferredTime}`
        : null,
      `Name: ${customerName}`,
      `Email: ${customerEmail} | Phone: ${customerPhone} (${contactPreference})`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-6 sm:p-12 text-center">
        <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#080808]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5D5D5] mb-2">
          Reference: {submittedRef}
        </p>
        <h2 className="font-[family-name:var(--font-sora)] text-2xl sm:text-3xl font-bold text-white mb-3">
          Quote Request {submissionMode === "local" ? "Ready" : "Received"}
        </h2>
        <p className="text-sm sm:text-base text-[#A6A6A6] max-w-lg mx-auto leading-relaxed mb-6">
          Thank you, {customerName}. Your enquiry for your {vehicleYear}{" "}
          {vehicleMake} {vehicleModel} ({selectedServiceObj?.name || serviceSlug})
          has been logged with reference <span className="text-white">{submittedRef}</span>.
        </p>

        {submissionMode === "local" && (
          <div className="mx-auto max-w-lg mb-8 rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] p-4 sm:p-5 text-left">
            <p className="text-xs text-[#D5D5D5] leading-relaxed mb-3">
              Your quote summary is ready below. Copy it or message{" "}
              <span className="text-white font-medium">
                {DEFAULT_BUSINESS_SETTINGS.instagram_handle}
              </span>{" "}
              directly to attach any photos and confirm your appointment:
            </p>
            <pre className="whitespace-pre-wrap text-[11px] leading-relaxed text-[#A6A6A6] bg-[#111111] border border-[#222222] rounded p-3 mb-3 font-sans">
              {buildSummaryText()}
            </pre>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCopySummary}
                className="w-full sm:w-auto"
              >
                <Copy className="h-3.5 w-3.5" />
                {copiedSummary ? "Copied Summary" : "Copy Enquiry Summary"}
              </Button>
              <a
                href={DEFAULT_BUSINESS_SETTINGS.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#2A2A2A] bg-[#191919] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-white hover:bg-[#222222] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                Send on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="md">
            RETURN HOME
          </ButtonLink>
          <ButtonLink href="/gallery" variant="outline" size="md">
            VIEW GALLERY
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] overflow-hidden">
      {/* Stepper Header */}
      <div className="border-b border-[#2A2A2A] bg-[#141414] px-4 py-4 sm:px-8 sm:py-5">
        {/* Compact mobile progress header */}
        <div className="flex sm:hidden items-center justify-between gap-3 mb-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5D5D5]">
            Step {step} of {STEPS.length}
          </span>
          <span className="text-xs font-semibold text-white">
            {STEPS[step - 1]?.title}
          </span>
        </div>
        <div className="h-1 w-full rounded-full bg-[#242424] overflow-hidden sm:hidden">
          <div
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>

        {/* Full horizontal stepper on sm+ */}
        <div className="hidden sm:flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isCompleted = step > item.id;
            return (
              <div
                key={item.id}
                className="flex items-center gap-2.5 shrink-0 pr-4"
              >
                <span
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold border transition-colors",
                    isCompleted
                      ? "bg-white text-[#080808] border-white"
                      : isActive
                        ? "bg-[#202020] text-white border-white"
                        : "bg-[#111111] text-[#A6A6A6] border-[#2A2A2A]"
                  )}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.id}
                </span>
                <span
                  className={cn(
                    "text-xs font-medium tracking-wide",
                    isActive || isCompleted ? "text-white" : "text-[#737373]"
                  )}
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-10">
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-[6px] border border-red-500/40 bg-red-950/30 p-4 text-xs sm:text-sm text-red-200"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* STEP 1 — VEHICLE DETAILS */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
                Step 1 — Vehicle Details
              </h2>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Tell us about the vehicle you would like DetailDaily to care for.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Vehicle Make *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Porsche, BMW, Audi"
                  value={vehicleMake}
                  onChange={(e) => setVehicleMake(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Vehicle Model *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 911 Carrera, M3, RS6"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Vehicle Year *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="e.g. 2022"
                  value={vehicleYear}
                  onChange={(e) => setVehicleYear(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Vehicle Type *
                </label>
                <select
                  required
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white focus:border-white focus:outline-none"
                >
                  <option value="">Select vehicle type</option>
                  {VEHICLE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Vehicle Colour *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jet Black Metallic, Nardo Grey"
                  value={vehicleColour}
                  onChange={(e) => setVehicleColour(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 — SERVICE REQUIREMENTS */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
                Step 2 — Service Requirements
              </h2>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Select from DetailDaily&apos;s confirmed services and describe
                your vehicle&apos;s current condition.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                Requested Service *
              </label>
              <select
                required
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white focus:border-white focus:outline-none"
              >
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                Area of Focus *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["Interior", "Exterior", "Both"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setServiceScope(option)}
                    className={cn(
                      "h-11 rounded-[6px] border text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer",
                      serviceScope === option
                        ? "bg-white text-[#080808] border-white"
                        : "bg-[#080808] text-[#A6A6A6] border-[#2A2A2A] hover:text-white"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                Current Vehicle Condition *
              </label>
              <select
                required
                value={vehicleCondition}
                onChange={(e) => setVehicleCondition(e.target.value)}
                className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white focus:border-white focus:outline-none"
              >
                <option value="">Select current condition</option>
                {VEHICLE_CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                Additional Requirements (Optional)
              </label>
              <textarea
                rows={4}
                placeholder="Mention any specific marks, pet hair, fabric stains, wheel focus, or paint concerns..."
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                className="w-full rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 3 — VEHICLE PHOTOGRAPHS */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
                Step 3 — Vehicle Photographs (Optional)
              </h2>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Upload up to {MAX_UPLOAD_FILES} clear photographs of your
                vehicle&apos;s exterior or interior (JPG, PNG, WEBP, or AVIF,
                max 5 MB each).
              </p>
            </div>

            {uploadNotice && (
              <div className="rounded-[6px] border border-[#2A2A2A] bg-[#191919] p-4 text-xs text-[#D5D5D5]">
                {uploadNotice}
              </div>
            )}

            <label className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#383838] bg-[#080808] px-6 py-10 text-center cursor-pointer hover:border-white/60 transition-colors">
              <Upload className="h-6 w-6 text-[#D5D5D5] mb-3" />
              <span className="text-sm font-medium text-white">
                Click to select vehicle photographs
              </span>
              <span className="text-xs text-[#A6A6A6] mt-1">
                {photos.length} / {MAX_UPLOAD_FILES} selected
              </span>
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(e) => handleFileSelect(e.target.files)}
                className="hidden"
              />
            </label>

            {photos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative rounded-lg border border-[#2A2A2A] bg-[#080808] overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={photo.previewUrl}
                        alt={photo.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                      {photo.uploading && (
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                          <Loader2 className="h-5 w-5 animate-spin text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px]">
                      <span className="truncate text-[#A6A6A6]">
                        {photo.error ? photo.error : photo.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        aria-label={`Remove ${photo.name}`}
                        className="text-[#A6A6A6] hover:text-white cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 4 — PREFERRED APPOINTMENT */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
                Step 4 — Preferred Appointment
              </h2>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Let us know when suits you best. This is a preference request
                only — appointments are confirmed directly after reviewing your
                quote.
              </p>
            </div>

            <div className="rounded-[6px] border border-[#2A2A2A] bg-[#191919] p-4 flex items-start gap-3 text-xs text-[#D5D5D5]">
              <Calendar className="h-4 w-4 shrink-0 mt-0.5 text-white" />
              <span>
                Submitting this form does not create an automatic booking. We
                will confirm exact studio dates and times with you directly.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white focus:border-white focus:outline-none [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Preferred Time Window
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white focus:border-white focus:outline-none"
                >
                  <option value="Morning (09:00 – 12:00)">
                    Morning (09:00 – 12:00)
                  </option>
                  <option value="Afternoon (12:00 – 17:00)">
                    Afternoon (12:00 – 17:00)
                  </option>
                  <option value="Flexible / Any Time">
                    Flexible / Any Time
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                Scheduling Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Any days you cannot drop off or collect your vehicle..."
                value={appointmentNotes}
                onChange={(e) => setAppointmentNotes(e.target.value)}
                className="w-full rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 5 — CUSTOMER DETAILS */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-white">
                Step 5 — Your Contact Details
              </h2>
              <p className="text-sm text-[#A6A6A6] mt-1">
                Where should DetailDaily send your tailored quote?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="UK mobile or landline"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full h-11 rounded-[6px] border border-[#2A2A2A] bg-[#080808] px-3.5 text-sm text-white placeholder:text-[#555555] focus:border-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-[#D5D5D5] mb-2">
                  Preferred Contact Method *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["Email", "Phone", "WhatsApp", "Either"] as const).map(
                    (pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setContactPreference(pref)}
                        className={cn(
                          "h-11 rounded-[6px] border text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer",
                          contactPreference === pref
                            ? "bg-white text-[#080808] border-white"
                            : "bg-[#080808] text-[#A6A6A6] border-[#2A2A2A] hover:text-white"
                        )}
                      >
                        {pref}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-[6px] border border-[#2A2A2A] bg-[#080808] p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="mt-1 h-4 w-4 accent-white"
              />
              <span className="text-xs text-[#A6A6A6] leading-relaxed">
                I consent to DetailDaily storing my vehicle details, uploaded
                photographs, and contact information to respond to this quote
                enquiry.
              </span>
            </label>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-10 pt-6 border-t border-[#2A2A2A] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleBack}
              className="w-full sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {step < 5 ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleNext}
              className="w-full sm:w-auto"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  SUBMITTING...
                </>
              ) : (
                <>
                  SUBMIT QUOTE REQUEST
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
