"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { siteConfig } from "@/src/data/siteConfig";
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
} from "lucide-react";

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Please provide your full legal name" })
    .max(80),
  phone: z
    .string()
    .min(10, { message: "Please provide a valid 10-digit mobile number" })
    .regex(/^[0-9+\s-]{10,15}$/, { message: "Invalid phone format" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  matterType: z
    .string()
    .min(1, { message: "Please select the legal matter category" }),
  message: z
    .string()
    .min(15, { message: "Please briefly describe your legal inquiry (min 15 characters)" })
    .max(2000),
  website_honeypot: z.string().optional(), // Honeypot field for bot spam prevention
});

type FormData = z.infer<typeof formSchema>;

export const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      matterType: "",
      message: "",
      website_honeypot: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    // Honeypot check
    if (data.website_honeypot) {
      console.warn("Spam detected via honeypot");
      return;
    }

    setIsSubmitting(true);

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error("Failed to send consultation inquiry.");
        }
      } else {
        // Simulated network delay for demo mode
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }

      toast.success("Consultation Request Received", {
        description:
          "Thank you, your message has reached Adv. Rajesh Sharma's chambers. We will contact you shortly.",
        duration: 5000,
      });

      setIsSubmitted(true);
      reset();
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong. Please call or WhatsApp our office.";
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
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            Chambers Consultation
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Schedule a Confidential Consultation
          </h2>
          <p className="text-base text-[#555555]">
            Visit our chambers at MG Road, Bengaluru or submit your legal inquiry for direct review.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-sm border border-[#E8E2D9] shadow-soft">
              <h3 className="font-serif-heading text-2xl font-bold text-[#111111] mb-6">
                Chamber Details
              </h3>

              <div className="space-y-6 text-sm">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111] mb-1">Office Address</h4>
                    <p className="text-[#555555] leading-relaxed">{siteConfig.contact.address}</p>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111] mb-1">Direct Chamber Line</h4>
                    <a
                      href={`tel:${siteConfig.contact.phoneRaw}`}
                      className="text-[#111111] hover:text-[#B08D57] font-medium transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111] mb-1">Confidential Email</h4>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#111111] hover:text-[#B08D57] font-medium transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111] mb-1">Consultation Hours</h4>
                    <p className="text-[#555555]">{siteConfig.contact.hours}</p>
                    <span className="text-xs text-[#B08D57] font-medium mt-1 block">
                      Prior appointment required for in-person chamber meetings
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="mt-8 pt-6 border-t border-[#E8E2D9]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#FAF8F5] border border-[#25D366]/40 hover:border-[#25D366] text-[#111111] rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Immediate Assistance via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white p-3 rounded-sm border border-[#E8E2D9] shadow-soft overflow-hidden">
              <div className="w-full h-60 rounded-sm overflow-hidden border border-[#E8E2D9]">
                <iframe
                  title="Chambers Location MG Road Bengaluru"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-center text-xs text-[#6B7280] mt-2">
                Law Chambers, MG Road, Bengaluru, Karnataka
              </p>
            </div>
          </div>

          {/* Right Column: React Hook Form */}
          <div id="contact-form" className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-sm border border-[#E8E2D9] shadow-soft">
            <h3 className="font-serif-heading text-2xl font-bold text-[#111111] mb-2">
              Send a Case Inquiry
            </h3>
            <p className="text-sm text-[#555555] mb-8">
              Fill out the details below. All submitted communications remain strictly confidential under advocate-client privilege.
            </p>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-[#FAF8F5] border border-[#B08D57] rounded-sm flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#111111]">Inquiry Dispatched</h4>
                  <p className="text-xs text-[#555555] mt-1">
                    Your consultation request has been recorded. Our legal office will contact you on your registered phone/email.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Honeypot field (hidden from view, traps automated bots) */}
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
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                  Full Name <span className="text-[#B08D57]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="e.g. Ramesh Chandra"
                  {...register("fullName")}
                  className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                    errors.fullName ? "border-red-500 focus:ring-red-400" : "border-[#E8E2D9] focus:border-[#B08D57]"
                  } rounded-sm text-sm text-[#111111] focus:outline-none transition-colors`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.fullName.message}</p>
                )}
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                    Mobile Number <span className="text-[#B08D57]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 00000"
                    {...register("phone")}
                    className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                      errors.phone ? "border-red-500 focus:ring-red-400" : "border-[#E8E2D9] focus:border-[#B08D57]"
                    } rounded-sm text-sm text-[#111111] focus:outline-none transition-colors`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.phone.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                    Email Address <span className="text-[#B08D57]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    {...register("email")}
                    className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                      errors.email ? "border-red-500 focus:ring-red-400" : "border-[#E8E2D9] focus:border-[#B08D57]"
                    } rounded-sm text-sm text-[#111111] focus:outline-none transition-colors`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1.5">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Type of Legal Matter */}
              <div>
                <label htmlFor="matterType" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                  Category of Legal Matter <span className="text-[#B08D57]">*</span>
                </label>
                <select
                  id="matterType"
                  {...register("matterType")}
                  className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                    errors.matterType ? "border-red-500 focus:ring-red-400" : "border-[#E8E2D9] focus:border-[#B08D57]"
                  } rounded-sm text-sm text-[#111111] focus:outline-none transition-colors`}
                >
                  <option value="">Select a Practice Area</option>
                  {siteConfig.practiceAreas.map((area) => (
                    <option key={area.id} value={area.title}>
                      {area.title}
                    </option>
                  ))}
                  <option value="General Consultation / Other">General Consultation / Other Matter</option>
                </select>
                {errors.matterType && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.matterType.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#111111] mb-2">
                  Summary of Case / Legal Matter <span className="text-[#B08D57]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Please describe the core timeline, relevant court notices or disputed parties..."
                  {...register("message")}
                  className={`w-full px-4 py-3 bg-[#FAF8F5] border ${
                    errors.message ? "border-red-500 focus:ring-red-400" : "border-[#E8E2D9] focus:border-[#B08D57]"
                  } rounded-sm text-sm text-[#111111] focus:outline-none transition-colors`}
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.message.message}</p>
                )}
              </div>

              {/* Small Statutory Disclaimer near form */}
              <div className="p-3.5 bg-[#FAF8F5] border border-[#E8E2D9] rounded-sm text-[11px] text-[#6B7280] leading-relaxed flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <p>
                  <strong>Confidentiality Note:</strong> {siteConfig.disclaimer}
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#111111] hover:bg-[#B08D57] text-white rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Request Consultation</span>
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
