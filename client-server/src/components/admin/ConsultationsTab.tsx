"use client";

import React, { useState, useMemo } from "react";
import {
  ConsultationRecord,
  ConsultationStatus,
  ManagedEnquiry,
  updateAdminConsultation,
  deleteAdminConsultation,
  saveAdminEnquiry,
} from "@/src/lib/chambersData";
import { ConfirmModal } from "@/src/components/admin/ConfirmModal";
import { toast } from "sonner";
import {
  Search,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  Clock,
  Trash2,
  FolderPlus,
  X,
  CheckCircle2,
  Eye,
  Save,
  Inbox,
} from "lucide-react";

interface ConsultationsTabProps {
  consultations: ConsultationRecord[];
  onRefresh: () => Promise<void>;
  onOpenEnquiryTab: () => void;
}

const STATUS_STYLES: Record<ConsultationStatus, string> = {
  New: "bg-amber-50 text-amber-800 border-amber-300",
  Scheduled: "bg-blue-50 text-blue-800 border-blue-300",
  Converted: "bg-emerald-50 text-emerald-800 border-emerald-300",
  Archived: "bg-neutral-100 text-neutral-600 border-neutral-300",
};

export const ConsultationsTab: React.FC<ConsultationsTabProps> = ({
  consultations,
  onRefresh,
  onOpenEnquiryTab,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selected, setSelected] = useState<ConsultationRecord | null>(null);
  const [editStatus, setEditStatus] = useState<ConsultationStatus>("New");
  const [editNotes, setEditNotes] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ConsultationRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = useMemo(() => {
    return consultations.filter((c) => {
      const matchesStatus = statusFilter === "All" || c.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.refId.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.matterType.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [consultations, statusFilter, searchQuery]);

  const openInspector = (item: ConsultationRecord) => {
    setSelected(item);
    setEditStatus(item.status);
    setEditNotes(item.adminNotes || "");
  };

  const handleSaveDetails = async () => {
    if (!selected) return;
    setIsSaving(true);
    try {
      await updateAdminConsultation(selected.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      toast.success("Consultation updated");
      await onRefresh();
      setSelected({ ...selected, status: editStatus, adminNotes: editNotes });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update consultation");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePromoteToDocket = async (item: ConsultationRecord) => {
    setIsSaving(true);
    try {
      const todayFormatted = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const newDocket: ManagedEnquiry = {
        refId: item.refId.toUpperCase(),
        clientName: item.fullName,
        matter: `${item.matterType} — Consultation Intake`,
        category: item.matterType,
        forum: "RCM LAW CHAMBERS — Initial Review",
        filingDate: todayFormatted,
        stage: "Consultation & Initial Scrutiny Scheduled",
        stageNumber: 1,
        totalStages: 5,
        statusBadge: "In Review",
        date: todayFormatted,
        lastUpdate: `Consultation booked (${item.consultationMode} • ${item.timeSlot}). Documents & brief under initial review.`,
        nextHearingDate: item.preferredDate || "To be confirmed",
        benchAssigned: "Adv. R. Chidananda Murthy — Chamber Review",
        documentsVerified: ["Consultation Intake Brief Registered"],
        milestones: [
          {
            date: todayFormatted,
            title: "Consultation Request Logged",
            description: `Online consultation registered via ${item.consultationMode}.`,
            completed: true,
          },
          {
            date: "Pending",
            title: "Document Verification",
            description: "Reviewing agreements, notices, and factual records.",
            completed: false,
          },
          {
            date: "Pending",
            title: "Notice / Pleadings Preparation",
            description: "Drafting legal notice, petition, or opinion.",
            completed: false,
          },
          {
            date: "Pending",
            title: "Court / Tribunal Filing",
            description: "Registry presentation and numbering.",
            completed: false,
          },
          {
            date: "Pending",
            title: "Hearing & Arguments",
            description: "Representation before concerned Court / Tribunal.",
            completed: false,
          },
        ],
      };

      await saveAdminEnquiry(newDocket);
      await updateAdminConsultation(item.id, {
        status: "Converted",
        adminNotes: editNotes,
      });
      toast.success(`Promoted ${item.refId} to live Case Docket!`, {
        description: "Client can now track it at /track-enquiry",
      });
      setSelected(null);
      await onRefresh();
      onOpenEnquiryTab();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to create case docket");
    } finally {
      setIsSaving(false);
    }
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteAdminConsultation(deleteTarget.id);
      toast.success("Consultation deleted");
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Header */}
      <div className="bg-white p-4 sm:p-6 rounded-lg border border-neutral-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
              Consultation Requests Inbox
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Review appointments submitted through the website and convert active matters into live case dockets.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold bg-neutral-100 px-3 py-1.5 rounded border border-neutral-200 self-start sm:self-center">
            Total: {consultations.length}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client name, ref ID, phone, or matter..."
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "New", "Scheduled", "Converted", "Archived"] as const).map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider border transition-colors ${
                    statusFilter === st
                      ? "bg-black text-white border-[#B08D57]"
                      : "bg-white text-neutral-700 border-neutral-300 hover:border-black"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Consultations List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-neutral-200 p-10 text-center">
          <Inbox className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
          <h3 className="font-serif-heading text-xl font-bold text-neutral-900">
            No Consultation Requests Found
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-md mx-auto">
            New appointments booked from the website consultation form will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-neutral-200 hover:border-[#B08D57] p-4 sm:p-6 transition-all shadow-2xs"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold bg-black text-[#C5A880] px-2.5 py-1 rounded border border-[#B08D57]/50">
                      {item.refId}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded border ${STATUS_STYLES[item.status]}`}
                    >
                      {item.status}
                    </span>
                    {item.emailDelivered && (
                      <span className="text-[11px] text-emerald-700 font-medium inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Emailed via Resend
                      </span>
                    )}
                    <span className="text-xs text-neutral-400">
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-heading text-xl font-bold text-neutral-950">
                      {item.fullName}{" "}
                      <span className="font-sans text-xs font-semibold text-[#B08D57] ml-1">
                        &bull; {item.matterType}
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 mt-1">
                      {item.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-600 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#B08D57]" />
                      {item.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5 break-all">
                      <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                      {item.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B08D57]" />
                      {item.timeSlot}
                    </span>
                    {item.preferredDate && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B08D57]" />
                        {item.preferredDate}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Row Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-neutral-100">
                  <button
                    onClick={() => openInspector(item)}
                    className="px-3.5 py-2 bg-black hover:bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider rounded border border-[#B08D57] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#B08D57]" />
                    <span>Inspect &amp; Manage</span>
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded border border-neutral-200 transition-colors"
                    title="Delete consultation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detailed Consultation Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4">
          <div className="bg-white rounded-lg border border-[#B08D57]/60 max-w-2xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl">
            <div className="bg-black text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 sticky top-0 z-10 border-b border-neutral-800">
              <div className="min-w-0">
                <span className="text-[11px] font-mono text-[#B08D57] uppercase tracking-wider block">
                  {selected.refId}
                </span>
                <h3 className="font-serif-heading text-lg sm:text-xl font-bold truncate">
                  {selected.fullName}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-neutral-50 p-4 rounded border border-neutral-200 text-xs">
                <div>
                  <span className="text-neutral-500 block">Matter Category</span>
                  <strong className="text-neutral-900 text-sm">{selected.matterType}</strong>
                </div>
                <div>
                  <span className="text-neutral-500 block">Consultation Mode</span>
                  <strong className="text-neutral-900">{selected.consultationMode}</strong>
                </div>
                <div>
                  <span className="text-neutral-500 block">Preferred Window &amp; Date</span>
                  <strong className="text-neutral-900">
                    {selected.timeSlot} {selected.preferredDate ? `• ${selected.preferredDate}` : ""}
                  </strong>
                </div>
                <div>
                  <span className="text-neutral-500 block">Contact Info</span>
                  <strong className="text-neutral-900 block">{selected.phone}</strong>
                  <span className="text-neutral-600 break-all">{selected.email}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 block mb-2">
                  Client Matter Summary
                </span>
                <div className="p-4 bg-white border border-neutral-200 rounded text-sm text-neutral-800 leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${selected.phone.replace(/[^0-9+]/g, "")}`}
                  className="px-3.5 py-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-semibold inline-flex items-center gap-1.5 border border-neutral-300"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B08D57]" />
                  Call Client
                </a>
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Re: Consultation Request ${selected.refId} — RCM LAW CHAMBERS`
                  )}`}
                  className="px-3.5 py-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-semibold inline-flex items-center gap-1.5 border border-neutral-300"
                >
                  <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                  Email Client
                </a>
                <a
                  href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hello ${selected.fullName}, this is Adv. R. Chidananda Murthy (RCM LAW CHAMBERS) regarding your consultation inquiry (${selected.refId}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-semibold inline-flex items-center gap-1.5 border border-neutral-300"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#B08D57]" />
                  WhatsApp Client
                </a>
              </div>

              {/* Status & Private Chamber Notes */}
              <div className="border-t border-neutral-200 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-800 mb-2">
                    Update Consultation Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as ConsultationStatus)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  >
                    <option value="New">New</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Converted">Converted to Case Docket</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-800 mb-2">
                    Private Chamber Notes (Admin Only)
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Internal remarks, fee quotes, or document checklist requested..."
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row gap-3 justify-between">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => handlePromoteToDocket(selected)}
                  className="px-4 py-2.5 rounded bg-neutral-900 hover:bg-black text-[#C5A880] border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>Promote to Live Case Docket</span>
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleSaveDetails}
                  className="px-5 py-2.5 rounded bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 text-[#B08D57]" />
                  <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        variant="danger"
        title="Delete Consultation Request"
        description={
          deleteTarget
            ? `Permanently delete consultation request ${deleteTarget.refId} from ${deleteTarget.fullName}? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Permanently"
        isLoading={isDeleting}
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
