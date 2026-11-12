"use client";

import { useRef, useState, type DragEvent, type MouseEvent } from "react";
import { DOCUMENT_RULES, type DocumentField } from "./apply-form.config";
import { FileIcon, UploadIcon } from "./icons";
import type { ApplyFormState } from "./useApplyForm";

interface DocumentUploadProps {
  field: DocumentField;
  form: ApplyFormState;
}

const fileTypeLabel = (file: File) =>
  file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    ? "PDF"
    : (file.name.split(".").pop() ?? "").toUpperCase();

export default function DocumentUpload({ field, form }: DocumentUploadProps) {
  const rule = DOCUMENT_RULES[field];
  const file = form.documents[field];
  const error = form.errors[field];
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) form.selectDocument(field, dropped);
  };

  const handleRemove = (e: MouseEvent) => {
    e.stopPropagation();
    form.removeDocument(field);
    if (inputRef.current) inputRef.current.value = "";
  };

  const stateClasses = isDragging
    ? "bg-[#E6EEFC] border-2 border-dashed border-[#1E4FB8]"
    : error
      ? "bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]"
      : "bg-[#F0F5FE] border-2 border-dashed border-[#1E4FB8]/40 hover:border-[#1E4FB8]";

  return (
    <div className="w-full flex flex-col gap-2">
      <label
        htmlFor={field}
        className="w-full font-chivo text-sm font-medium text-[#0B1F44] leading-5 select-none flex items-center gap-1"
      >
        <span>{rule.label}</span>
        <span className="text-[#DC2626] font-bold">*</span>
      </label>

      <div
        role="button"
        tabIndex={0}
        aria-label={`Upload your ${rule.label.toLowerCase()}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`w-full h-full rounded-[12px] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer select-none text-center ${stateClasses}`}
      >
        <input
          ref={inputRef}
          id={field}
          type="file"
          accept={rule.accept}
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) form.selectDocument(field, selected);
          }}
          className="hidden"
        />

        {file ? (
          <div className="flex flex-col items-center gap-2 min-w-0 max-w-full">
            <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center shadow-sm text-[#1E4FB8]">
              <FileIcon size={24} strokeWidth={2} />
            </div>
            <span className="font-chivo font-medium text-base text-[#0B1F44] break-all">{file.name}</span>
            <span className="font-chivo text-xs text-[#6B7280]">
              {(file.size / 1024).toFixed(1)} KB · {fileTypeLabel(file)}
            </span>
            <button
              type="button"
              onClick={handleRemove}
              className="text-xs text-[#DC2626] font-medium hover:underline mt-1"
            >
              Remove file
            </button>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center shadow-sm text-[#1E4FB8]">
              <UploadIcon size={22} strokeWidth={2} />
            </div>
            <p className="font-chivo text-base text-[#0B1F44] leading-6">
              Drag & drop here, or{" "}
              <span className="text-[#1E4FB8] font-medium underline">browse files</span>
            </p>
            <p className="font-chivo text-xs text-[#6B7280] leading-4">
              {rule.hint} · {rule.formatsText}
            </p>
          </>
        )}
      </div>
      {error && <p className="text-xs text-[#DC2626]">{error}</p>}
    </div>
  );
}
