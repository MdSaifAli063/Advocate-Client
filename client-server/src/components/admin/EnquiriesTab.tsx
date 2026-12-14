"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ManagedEnquiry,
  saveAdminEnquiry,
  deleteAdminEnquiry,
} from "@/src/lib/chambersData";
import { SampleEnquiry, CaseMilestone } from "@/src/data/siteConfig";
import { ConfirmModal } from "@/src/components/admin/ConfirmModal";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  X,
  Save,
  CheckCircle2,
  FolderSearch,
} from "lucide-react";

const PIPELINE_STAGES = [
  { num: 1, short: "Intake", label: "Intake & Scrutiny" },
  { num: 2, short: "Verification", label: "Document Verification" },
  { num: 3, short: "Notice", label: "Notice / Pleadings" },
  { num: 4, short: "Listing", label: "Court Listing & Process" },
  { num: 5, short: "Order", label: "Arguments & Order" },
] as const;

interface EnquiriesTabProps {
  enquiries: ManagedEnquiry[];
  onRefresh: () => Promise<void>;
}

function createBlankEnquiry(): ManagedEnquiry {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const year = new Date().getFullYear();
  const suffix = Math.floor(200 + Math.random() * 799);

  return {
    refId: `RCM-${year}-${suffix}`,
    clientName: "",
    matter: "",
    category: "Civil Law",
    forum: "Trial Court / High Court",
    filingDate: today,
    stage: "Intake & Scrutiny",
    stageNumber: 1,
    totalStages: 5,
    statusBadge: "Active",
    date: today,
    lastUpdate: "",
    nextHearingDate: "",
    benchAssigned: "RCM LAW CHAMBERS",
    documentsVerified: [""],
    milestones: [
      {
        date: today,
        title: "Case Intake & Brief Scrutiny",
        description: "Initial conference held and factual records verified.",
        completed: true,
      },
    ],
  };
}

export const EnquiriesTab: React.FC<EnquiriesTabProps> = ({
  enquiries,
  onRefresh,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<ManagedEnquiry | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [updatingStageRef, setUpdatingStageRef] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ManagedEnquiry | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enquiries;
    return enquiries.filter(
      (item) =>
        item.refId.toLowerCase().includes(q) ||
        item.clientName.toLowerCase().includes(q) ||
        item.matter.toLowerCase().includes(q) ||
        item.forum.toLowerCase().includes(q)
    );
  }, [enquiries, searchQuery]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.refId.trim() || !editing.clientName.trim() || !editing.matter.trim()) {
      toast.error("Reference ID, Client Name, and Matter Title are required.");
      return;
    }

    setIsSaving(true);
    try {
      await saveAdminEnquiry(editing);
      toast.success(`Saved Case Docket ${editing.refId.toUpperCase()}`);
      setEditing(null);
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save docket");
    } finally {
      setIsSaving(false);
    }
  };

  const handleQuickStageChange = async (
    item: ManagedEnquiry,
    nextStageNum: number
  ) => {
    if (updatingStageRef === item.refId) return;
    const stageMeta = PIPELINE_STAGES.find((s) => s.num === nextStageNum);
    if (!stageMeta) return;

    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const nextStatus: SampleEnquiry["statusBadge"] =
      nextStageNum === 5
        ? "Completed"
        : item.statusBadge === "Completed"
        ? "Active"
        : item.statusBadge;

    setUpdatingStageRef(item.refId);
    try {
      await saveAdminEnquiry({
        ...item,
        stageNumber: nextStageNum,
        stage: stageMeta.label,
        statusBadge: nextStatus,
        date: today,
      });
      toast.success(`${item.refId} moved to Stage 0${nextStageNum}`, {
        description: stageMeta.label,
      });
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update stage");
    } finally {
      setUpdatingStageRef(null);
    }
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteAdminEnquiry(deleteTarget.refId);
      toast.success(`Deleted ${deleteTarget.refId}`);
      setDeleteTarget(null);
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  const addDocumentRow = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      documentsVerified: [...editing.documentsVerified, ""],
    });
  };

  const updateDocumentRow = (idx: number, val: string) => {
    if (!editing) return;
    const next = [...editing.documentsVerified];
    next[idx] = val;
    setEditing({ ...editing, documentsVerified: next });
  };

  const removeDocumentRow = (idx: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      documentsVerified: editing.documentsVerified.filter((_, i) => i !== idx),
    });
  };

  const addMilestoneRow = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      milestones: [
        ...editing.milestones,
        { date: "Pending", title: "", description: "", completed: false },
      ],
    });
  };

  const updateMilestoneRow = (
    idx: number,
    field: keyof CaseMilestone,
    val: string | boolean
  ) => {
    if (!editing) return;
    const next = editing.milestones.map((m, i) =>
      i === idx ? { ...m, [field]: val } : m
    );
    setEditing({ ...editing, milestones: next });
  };

  const removeMilestoneRow = (idx: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      milestones: editing.milestones.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white p-4 sm:p-6 rounded-lg border border-neutral-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
              Case Enquiry Tracking Dockets
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Create and update live procedural stages, hearing dates, and verified records visible on{" "}
              <Link href="/track-enquiry" target="_blank" className="text-[#B08D57] underline font-medium">
                /track-enquiry
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setEditing(createBlankEnquiry())}
              className="px-4 py-2.5 rounded bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4 text-[#B08D57]" />
              <span>New Case Docket</span>
            </button>
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by Reference ID, client name, or court..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Dockets Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-neutral-200 p-10 text-center">
          <FolderSearch className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
          <h3 className="font-serif-heading text-xl font-bold text-neutral-900">
            No Live Case Dockets Yet
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 mb-5 max-w-md mx-auto">
            Click &ldquo;New Case Docket&rdquo; to publish a live client tracking file.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.refId}
              className="bg-white rounded-lg border border-neutral-200 border-t-2 border-t-[#B08D57] p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-all"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold bg-black text-[#C5A880] px-2.5 py-1 rounded border border-[#B08D57]/50">
                    {item.refId}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-neutral-100 border border-neutral-300 text-neutral-800">
                    {item.statusBadge} &bull; Stage {item.stageNumber}/{item.totalStages}
                  </span>
                </div>

                <h3 className="font-serif-heading text-lg font-bold text-neutral-950">
                  {item.clientName}
                </h3>
                <p className="text-xs font-semibold text-neutral-700">{item.matter}</p>
                <p className="text-xs text-neutral-500">
                  <strong>Forum:</strong> {item.forum}
                </p>
                <p className="text-xs text-neutral-600 bg-neutral-50 p-2.5 rounded border border-neutral-200">
                  <strong>Stage:</strong> {item.stage}
                  {item.nextHearingDate ? ` • Next: ${item.nextHearingDate}` : ""}
                </p>

                {/* Interactive 5-Stage Procedural Pipeline */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-500 font-semibold mb-2">
                    <span>Procedural Pipeline</span>
                    <span className="text-[#B08D57]">
                      Click stage to update live
                    </span>
                  </div>

                  {/* Progress Track */}
                  <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden mb-2.5">
                    <div
                      className="h-full bg-[#B08D57] transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(10, (item.stageNumber / (item.totalStages || 5)) * 100)
                        )}%`,
                      }}
                    />
                  </div>

                  {/* 5 Stage Step Buttons */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {PIPELINE_STAGES.map((st) => {
                      const isDone = st.num < item.stageNumber;
                      const isCurrent = st.num === item.stageNumber;
                      const isBusy = updatingStageRef === item.refId;

                      return (
                        <button
                          key={st.num}
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleQuickStageChange(item, st.num)}
                          title={`Set Stage 0${st.num}: ${st.label}`}
                          className={`p-1.5 rounded border text-center transition-all flex flex-col items-center justify-center gap-0.5 ${
                            isCurrent
                              ? "bg-black text-white border-[#B08D57] shadow-xs"
                              : isDone
                              ? "bg-[#B08D57]/10 text-neutral-900 border-[#B08D57]/50 hover:bg-[#B08D57]/20"
                              : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-400 hover:text-neutral-800"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-mono font-bold ${
                              isCurrent
                                ? "text-[#C5A880]"
                                : isDone
                                ? "text-[#B08D57]"
                                : "text-neutral-400"
                            }`}
                          >
                            0{st.num}
                          </span>
                          <span className="text-[10px] font-semibold leading-tight truncate w-full">
                            {st.short}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/track-enquiry?ref=${encodeURIComponent(item.refId)}`}
                  target="_blank"
                  className="text-xs text-[#B08D57] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Preview Live Docket</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditing(item)}
                    className="px-3 py-1.5 rounded bg-neutral-100 hover:bg-black hover:text-white text-neutral-900 text-xs font-semibold border border-neutral-300 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="p-1.5 rounded text-neutral-400 hover:text-red-600 hover:bg-red-50 border border-neutral-200"
                    title="Delete docket"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Case Docket Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-lg border border-[#B08D57]/60 max-w-3xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl"
          >
            <div className="bg-black text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sticky top-0 z-10 border-b border-neutral-800">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                  Case Docket Editor
                </span>
                <h3 className="font-serif-heading text-lg sm:text-xl font-bold truncate">
                  {editing.refId || "New Case Reference"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Reference ID *
                  </label>
                  <input
                    required
                    value={editing.refId}
                    onChange={(e) =>
                      setEditing({ ...editing, refId: e.target.value.toUpperCase() })
                    }
                    placeholder="RCM-2026-201"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded font-mono font-bold text-sm focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Client / Applicant Name *
                  </label>
                  <input
                    required
                    value={editing.clientName}
                    onChange={(e) =>
                      setEditing({ ...editing, clientName: e.target.value })
                    }
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Subject Matter / Relief Sought *
                </label>
                <input
                  required
                  value={editing.matter}
                  onChange={(e) => setEditing({ ...editing, matter: e.target.value })}
                  placeholder="e.g. Writ Petition (Art. 226) / NI Act Sec. 138 Recovery"
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <input
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Jurisdiction / Court Forum
                  </label>
                  <input
                    value={editing.forum}
                    onChange={(e) => setEditing({ ...editing, forum: e.target.value })}
                    placeholder="High Court / KAT / Trial Court"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Status Badge
                  </label>
                  <select
                    value={editing.statusBadge}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        statusBadge: e.target.value as SampleEnquiry["statusBadge"],
                      })
                    }
                    className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  >
                    <option value="Active">Active</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Review">In Review</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Pipeline Stage (1–5)
                  </label>
                  <select
                    value={editing.stageNumber}
                    onChange={(e) => {
                      const num = Number(e.target.value);
                      const stageMeta = PIPELINE_STAGES.find((s) => s.num === num);
                      setEditing({
                        ...editing,
                        stageNumber: num,
                        stage: stageMeta ? stageMeta.label : editing.stage,
                      });
                    }}
                    className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  >
                    {PIPELINE_STAGES.map((st) => (
                      <option key={st.num} value={st.num}>
                        0{st.num} — {st.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Filing Date
                  </label>
                  <input
                    value={editing.filingDate}
                    onChange={(e) => setEditing({ ...editing, filingDate: e.target.value })}
                    className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Current Procedural Stage Title
                  </label>
                  <input
                    value={editing.stage}
                    onChange={(e) => setEditing({ ...editing, stage: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Next Hearing / Action Window
                  </label>
                  <input
                    value={editing.nextHearingDate || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, nextHearingDate: e.target.value })
                    }
                    placeholder="e.g. 18 Dec 2026, 10:30 AM"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Latest Update Summary
                  </label>
                  <input
                    value={editing.lastUpdate}
                    onChange={(e) => setEditing({ ...editing, lastUpdate: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Update Date
                  </label>
                  <input
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Verified Documents Builder */}
              <div className="bg-neutral-50 p-4 rounded border border-neutral-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                    Verified Documents on Record
                  </span>
                  <button
                    type="button"
                    onClick={addDocumentRow}
                    className="text-xs font-semibold text-[#B08D57] hover:underline"
                  >
                    + Add Document
                  </button>
                </div>
                {editing.documentsVerified.map((docItem, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      value={docItem}
                      onChange={(e) => updateDocumentRow(idx, e.target.value)}
                      placeholder="Document name (e.g. Certified Sale Deed 2022)"
                      className="flex-1 px-3 py-2 bg-white border border-neutral-300 rounded text-xs focus:outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={() => removeDocumentRow(idx)}
                      className="p-1.5 text-neutral-400 hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Milestones Timeline Builder */}
              <div className="bg-neutral-50 p-4 rounded border border-neutral-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                    Procedural Milestones Timeline
                  </span>
                  <button
                    type="button"
                    onClick={addMilestoneRow}
                    className="text-xs font-semibold text-[#B08D57] hover:underline"
                  >
                    + Add Milestone
                  </button>
                </div>
                {editing.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-3 rounded border border-neutral-200 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 justify-between">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={m.completed}
                          onChange={(e) =>
                            updateMilestoneRow(idx, "completed", e.target.checked)
                          }
                          className="accent-black"
                        />
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            m.completed ? "text-[#B08D57]" : "text-neutral-300"
                          }`}
                        />
                        <span>Completed</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => removeMilestoneRow(idx)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        value={m.date}
                        onChange={(e) => updateMilestoneRow(idx, "date", e.target.value)}
                        placeholder="Date (e.g. 06 Dec 2026)"
                        className="px-2.5 py-1.5 bg-neutral-50 border border-neutral-300 rounded text-xs"
                      />
                      <input
                        value={m.title}
                        onChange={(e) => updateMilestoneRow(idx, "title", e.target.value)}
                        placeholder="Milestone title"
                        className="sm:col-span-2 px-2.5 py-1.5 bg-neutral-50 border border-neutral-300 rounded text-xs font-semibold"
                      />
                    </div>
                    <input
                      value={m.description}
                      onChange={(e) =>
                        updateMilestoneRow(idx, "description", e.target.value)
                      }
                      placeholder="Milestone description"
                      className="w-full px-2.5 py-1.5 bg-neutral-50 border border-neutral-300 rounded text-xs"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full sm:w-auto px-5 py-2.5 rounded bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 text-[#B08D57]" />
                  <span>{isSaving ? "Saving..." : "Save Case Docket"}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        variant="danger"
        title="Delete Case Tracking Docket"
        description={
          deleteTarget
            ? `Permanently delete docket ${deleteTarget.refId} (${deleteTarget.clientName})? Clients will no longer be able to track this reference.`
            : ""
        }
        confirmLabel="Delete Docket"
        isLoading={isDeleting}
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
