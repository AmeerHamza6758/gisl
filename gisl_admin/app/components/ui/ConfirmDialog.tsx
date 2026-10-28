"use client";

import React, { useEffect } from "react";
import Button from "./Button";
import type { ConfirmVariant } from "@/lib/utils/confirm";

export interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  message: string;
  itemName?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title = "Confirm Deletion",
  message,
  itemName,
  confirmText = "Yes, Delete",
  cancelText = "Cancel",
  variant = "danger",
  isLoading = false,
  onConfirm,
  onCancel,
}) => {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isLoading) {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onCancel]);

  if (!isOpen) return null;

  const isDanger = variant === "danger";
  const isWarning = variant === "warning";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
      onClick={() => {
        if (!isLoading) onCancel();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-[24px] shadow-2xl border border-[#E2E8F0] p-6 sm:p-7 flex flex-col gap-5 animate-in zoom-in-95 duration-150"
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
              isDanger
                ? "bg-rose-50 text-rose-600 border-rose-200"
                : isWarning
                ? "bg-amber-50 text-amber-600 border-amber-200"
                : "bg-blue-50 text-[#1E4FB8] border-blue-200"
            }`}
          >
            {isDanger ? (
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            ) : isWarning ? (
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            )}
          </div>

          <div className="flex flex-col min-w-0 flex-1">
            <h3
              id="confirm-dialog-title"
              className="font-montserrat font-bold text-lg text-[#0B1F44] leading-6"
            >
              {title}
            </h3>
            <p
              id="confirm-dialog-desc"
              className="font-chivo text-sm text-[#64748B] mt-1.5 leading-relaxed"
            >
              {message}
            </p>
          </div>
        </div>

        {itemName && (
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2">
            <span className="font-chivo text-xs text-[#94A3B8] shrink-0 font-medium">
              Item:
            </span>
            <span className="font-mono text-xs font-semibold text-[#0B1F44] truncate">
              {itemName}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F1F5F9]">
          <Button
            type="button"
            variant="outline-gray"
            size="md"
            disabled={isLoading}
            showIcon={false}
            onClick={onCancel}
          >
            {cancelText}
          </Button>

          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className={`
              px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-150
              cursor-pointer select-none shadow-sm disabled:opacity-50 disabled:cursor-not-allowed
              ${
                isDanger
                  ? "bg-rose-600 hover:bg-rose-700 active:bg-rose-800 focus:ring-4 focus:ring-rose-200"
                  : isWarning
                  ? "bg-amber-600 hover:bg-amber-700 active:bg-amber-800 focus:ring-4 focus:ring-amber-200"
                  : "bg-[#1E4FB8] hover:bg-[#153a8a] active:bg-[#0f2c6c] focus:ring-4 focus:ring-blue-200"
              }
            `}
          >
            {isLoading ? "Processing..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
