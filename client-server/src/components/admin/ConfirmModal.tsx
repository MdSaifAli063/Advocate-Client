"use client";

import React, { useEffect } from "react";
import { AlertTriangle, LogOut, Trash2, X, Loader2 } from "lucide-react";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "signout";
  isLoading?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "danger",
  isLoading = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) {
        onCancel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isLoading, onCancel]);

  if (!open) return null;

  const isDanger = variant === "danger";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={() => {
        if (!isLoading) onCancel();
      }}
    >
      <div
        className="bg-white rounded-lg border border-[#B08D57]/70 border-t-4 border-t-[#B08D57] max-w-md w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-black text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-neutral-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-neutral-900 border border-[#B08D57]/60 flex items-center justify-center shrink-0">
              {isDanger ? (
                <AlertTriangle className="w-4 h-4 text-[#C5A880]" />
              ) : (
                <LogOut className="w-4 h-4 text-[#C5A880]" />
              )}
            </div>
            <h3
              id="confirm-modal-title"
              className="font-serif-heading text-lg font-bold text-white truncate"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 disabled:opacity-50 shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6">
          <p className="text-sm text-neutral-700 leading-relaxed">{description}</p>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <button
              type="button"
              disabled={isLoading}
              onClick={onCancel}
              className="w-full sm:w-auto px-4 py-2.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold uppercase tracking-wider border border-neutral-300 transition-colors disabled:opacity-50"
            >
              {cancelLabel}
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => void onConfirm()}
              className={`w-full sm:w-auto px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 ${
                isDanger
                  ? "bg-red-700 hover:bg-red-800 text-white border border-red-900"
                  : "bg-black hover:bg-neutral-900 text-white border border-[#B08D57]"
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isDanger ? (
                <Trash2 className="w-3.5 h-3.5" />
              ) : (
                <LogOut className="w-3.5 h-3.5 text-[#B08D57]" />
              )}
              <span>{isLoading ? "Processing..." : confirmLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
