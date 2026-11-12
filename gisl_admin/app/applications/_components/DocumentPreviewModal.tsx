"use client";

import { useEffect, useState } from "react";
import { Button, CircleLoader } from "@/components/ui";
import {
  DOCUMENT_LABELS,
  downloadDocument,
  loadDocument,
  type Application,
  type ApplicationDocument,
} from "@/hooks/useApplicationsAdmin";

interface DocumentPreviewModalProps {
  application: Pick<Application, "id" | "reference" | "fullName">;
  document: ApplicationDocument;
  onClose: () => void;
}

type PreviewState =
  | { status: "loading" }
  | { status: "ready"; blob: Blob; url: string }
  | { status: "error"; message: string };

export default function DocumentPreviewModal({ application, document, onClose }: DocumentPreviewModalProps) {
  const [state, setState] = useState<PreviewState>({ status: "loading" });
  const label = DOCUMENT_LABELS[document];

  useEffect(() => {
    let active = true;
    let url: string | null = null;

    loadDocument(application.id, document)
      .then((blob) => {
        if (!active) return;
        url = URL.createObjectURL(blob);
        setState({ status: "ready", blob, url });
      })
      .catch((err: unknown) => {
        if (!active) return;
        setState({
          status: "error",
          message: err instanceof Error ? err.message : `Failed to load ${label.toLowerCase()}`,
        });
      });

    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [application.id, document, label]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-preview-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-[85vh] bg-white rounded-[24px] shadow-2xl border border-[#E2E8F0] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
      >
        <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#F1F5F9]">
          <div className="flex flex-col min-w-0">
            <h2 id="document-preview-title" className="font-montserrat font-bold text-lg text-[#0B1F44] truncate">
              {label}
            </h2>
            <span className="font-chivo text-xs text-[#6B7280] truncate">
              {application.fullName} · <span className="font-mono">{application.reference}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              showIcon={false}
              disabled={state.status !== "ready"}
              onClick={() => state.status === "ready" && void downloadDocument(application, document, state.blob)}
            >
              Download
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="text-[#94A3B8] hover:text-[#0B1F44] p-1.5 rounded-lg hover:bg-[#F4F6FA] transition-colors cursor-pointer"
              aria-label="Close preview"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 bg-[#F4F6FA] flex items-center justify-center">
          {state.status === "loading" && (
            <div className="flex flex-col items-center gap-3">
              <CircleLoader size="md" />
              <span className="font-chivo text-sm text-[#6B7280]">Loading {label.toLowerCase()}…</span>
            </div>
          )}

          {state.status === "error" && (
            <p className="font-chivo text-sm text-[#DC2626] px-6 text-center">{state.message}</p>
          )}

          {state.status === "ready" &&
            (state.blob.type.startsWith("image/") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={state.url} alt={label} className="max-w-full max-h-full object-contain p-4" />
            ) : (
              <iframe src={state.url} title={label} className="w-full h-full border-0 bg-white" />
            ))}
        </div>
      </div>
    </div>
  );
}
