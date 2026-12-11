"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { siteConfig } from "@/src/data/siteConfig";
import {
  consultationSchema,
  ConsultationFormData,
} from "@/src/lib/consultationSchema";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ShieldAlert,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

type FormData = ConsultationFormData;

function getFallbackReference(): string {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return `RCM-${new Date().getFullYear()}-${100 + (arr[0] % 900)}`;
  }
  return `RCM-${new Date().getFullYear()}-101`;
}

export const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [generatedRefId, setGeneratedRefId] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      matterType: "",
      consultationMode: "In-Person Consultation (RCM LAW CHAMBERS)",
      timeSlot: "Morning (10:00 AM - 01:00 PM)",
      preferredDate: "",
      message: "",
      website_honeypot: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    if (data.website_honeypot) {
      console.warn("Spam detected via honeypot");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setIsSubmitted(false);

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/consultation";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        refId?: string;
        emailDelivered?: boolean;
        clientEmailDelivered?: boolean;
        error?: string;
      };

      if (!response.ok || result.success === false) {
        throw new Error(
          result.error || "Failed to send consultation inquiry. Please try again."
        );
      }

      const newRef = result.refId || getFallbackReference();
      setGeneratedRefId(newRef);

      toast.success("Consultation Request Received", {
        description:
          result.emailDelivered && result.clientEmailDelivered
            ? `Reference ${newRef} emailed to you and ${siteConfig.firmName}.`
            : result.emailDelivered
            ? `Reference ${newRef} emailed & logged with ${siteConfig.firmName}.`
            : `Reference ${newRef} recorded in our chambers docket. Our office will contact you shortly.`,
        duration: 6000,
      });

      setIsSubmitted(true);
      reset();
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call or WhatsApp our office.";
      setSubmitError(errorMessage);
      toast.error("Submission Error", {
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    siteConfig.contact.whatsAppMessage
  )}`;

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-28 bg-[#F9FAFB] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            Online Consultation &amp; Appointment Request
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Schedule a Confidential Consultation
          </h2>
          <p className="text-base text-neutral-600">
            Book an appointment at {siteConfig.firmName} or schedule an encrypted virtual consultation.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-sm">
              <h3 className="font-serif-heading text-2xl font-bold text-neutral-900 mb-6">
                {siteConfig.firmName} Details
              </h3>

              <div className="space-y-6 text-sm">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Office Address</h4>
                    <p className="text-neutral-600 leading-relaxed">{siteConfig.contact.address}</p>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Direct Chamber Line</h4>
                    <a
                      href={`tel:${siteConfig.contact.phoneRaw}`}
                      className="text-neutral-900 hover:text-black font-medium underline underline-offset-2"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-900 mb-1">Confidential Correspondence</h4>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-neutral-900 hover:text-black font-medium underline underline-offset-2 break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Consultation Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 mb-1">Consultation Hours</h4>
                    <p className="text-neutral-600">{siteConfig.contact.hours}</p>
                    <span className="text-xs text-neutral-500 font-medium mt-1 block">
                      Prior appointment required
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-8 pt-6 border-t border-neutral-200">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-neutral-900 hover:bg-black text-white rounded text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant Chambers Chat via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white p-3 rounded border border-neutral-200 shadow-sm overflow-hidden">
              <div className="w-full h-60 rounded overflow-hidden border border-neutral-200">
                <iframe
                  title={`${siteConfig.firmName} Location`}
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-center text-xs text-neutral-500 mt-2">
                {siteConfig.firmName} &bull; {siteConfig.contact.address}
              </p>
            </div>
          </div>

          {/* Right Column: React Hook Form */}
          <div id="contact-form" className="lg:col-span-7 bg-white p-6 sm:p-10 rounded border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-sm">
            <h3 className="font-serif-heading text-2xl font-bold text-neutral-900 mb-2">
              Book Appointment & Case Inquiry
            </h3>
            <p className="text-sm text-neutral-600 mb-8">
              Submit your matter details. All submissions are protected under advocate-client legal privilege.
            </p>

            {submitError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs text-red-800 leading-relaxed">
                  <strong className="block font-semibold mb-0.5">Unable to Deliver Request</strong>
                  <span>{submitError}</span>
                </div>
              </div>
            )}

            {isSubmitted && (
              <div className="mb-6 p-5 bg-neutral-50 border border-[#B08D57] rounded flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-neutral-900">Appointment Request Registered</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Your consultation request has been recorded in our docket. Our chamber clerk will contact you on your registered phone/email to confirm the appointment.
                  </p>
                  {generatedRefId && (
                    <div className="mt-3 pt-3 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#B08D57]">
                        Tracking Ref: {generatedRefId}
                      </span>
                      <Link
                        href={`/track-enquiry?ref=${generatedRefId}`}
                        className="text-xs text-black font-semibold underline underline-offset-2 hover:text-[#B08D57] flex items-center gap-1"
                      >
                        <span>Track Case in Dedicated Portal →</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Honeypot field */}
              <input
                type="text"
                {...register("website_honeypot")}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                  Full Legal Name <span className="text-black">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="e.g. Ramesh Chandra"
                  {...register("fullName")}
                  className={`w-full px-4 py-3 bg-neutral-50 border ${
                    errors.fullName ? "border-red-500 focus:ring-red-400" : "border-neutral-300 focus:border-black"
                  } rounded text-sm text-neutral-900 focus:outline-none transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.fullName.message}</p>
                )}
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Mobile Number <span className="text-black">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 90000 00000"
                    {...register("phone")}
                    className={`w-full px-4 py-3 bg-neutral-50 border ${
                      errors.phone ? "border-red-500 focus:ring-red-400" : "border-neutral-300 focus:border-black"
                    } rounded text-sm text-neutral-900 focus:outline-none transition-colors`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.phone.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Email Address <span className="text-black">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    {...register("email")}
                    className={`w-full px-4 py-3 bg-neutral-50 border ${
                      errors.email ? "border-red-500 focus:ring-red-400" : "border-neutral-300 focus:border-black"
                    } rounded text-sm text-neutral-900 focus:outline-none transition-colors`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Practice Area & Consultation Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="matterType" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Category of Matter <span className="text-black">*</span>
                  </label>
                  <select
                    id="matterType"
                    {...register("matterType")}
                    className={`w-full px-4 py-3 bg-neutral-50 border ${
                      errors.matterType ? "border-red-500 focus:ring-red-400" : "border-neutral-300 focus:border-black"
                    } rounded text-sm text-neutral-900 focus:outline-none transition-colors`}
                  >
                    <option value="">Select a Practice Area</option>
                    {siteConfig.practiceAreas.map((area) => (
                      <option key={area.id} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                  {errors.matterType && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.matterType.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="consultationMode" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Consultation Mode <span className="text-black">*</span>
                  </label>
                  <select
                    id="consultationMode"
                    {...register("consultationMode")}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black rounded text-sm text-neutral-900 focus:outline-none transition-colors"
                  >
                    <option value="In-Person Consultation (RCM LAW CHAMBERS)">
                      In-Person ({siteConfig.firmName})
                    </option>
                    <option value="Virtual Legal Video Conference (Google Meet / Zoom)">
                      Virtual Video Conference
                    </option>
                  </select>
                </div>
              </div>

              {/* Time Window & Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="timeSlot" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Preferred Time Slot <span className="text-black">*</span>
                  </label>
                  <select
                    id="timeSlot"
                    {...register("timeSlot")}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black rounded text-sm text-neutral-900 focus:outline-none transition-colors"
                  >
                    <option value="Morning (10:00 AM - 01:00 PM)">Morning (10:00 AM – 01:00 PM)</option>
                    <option value="Afternoon (02:00 PM - 05:00 PM)">Afternoon (02:00 PM – 05:00 PM)</option>
                    <option value="Evening (05:00 PM - 07:00 PM)">Evening (05:00 PM – 07:00 PM)</option>
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="preferredDate" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                    Preferred Consultation Date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    {...register("preferredDate")}
                    className="w-full min-w-0 px-4 py-3 bg-neutral-50 border border-neutral-300 focus:border-black rounded text-sm text-neutral-900 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2">
                  Summary of Case / Legal Matter <span className="text-black">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Please outline the core background, court listing status (if already filed), and key relief sought..."
                  {...register("message")}
                  className={`w-full px-4 py-3 bg-neutral-50 border ${
                    errors.message ? "border-red-500 focus:ring-red-400" : "border-neutral-300 focus:border-black"
                  } rounded text-sm text-neutral-900 focus:outline-none transition-colors resize-y`}
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.message.message}</p>
                )}
              </div>

              {/* Disclaimer Notice */}
              <div className="p-3.5 bg-neutral-100 border border-neutral-200 rounded text-[11px] text-neutral-600 leading-relaxed flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                <span>
                  Notice: Submitting this form requests an appointment and does not automatically form an advocate-client fiduciary relationship until formal vakalatnama / chamber engagement.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-black text-white hover:bg-neutral-900 border border-[#B08D57] disabled:bg-neutral-400 transition-colors font-semibold text-xs uppercase tracking-widest rounded shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Intake Form...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Appointment & Inquiry Request</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
