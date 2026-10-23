"use client";

import { useRef, useState, type DragEvent, type MouseEvent } from "react";
import { FileIcon, UploadIcon } from "./icons";

interface CvUploadProps {
  file: File | null;
  error?: string;
  onSelect: (file: File) => boolean;
  onRemove: () => void;
}

/** Drag & drop / browse dropzone for the applicant's CV (PDF, max 10MB) */
export default function CvUpload({ file, error, onSelect, onRemove }: CvUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) onSelect(dropped);
  };

  const handleRemove = (e: MouseEvent) => {
    e.stopPropagation();
    onRemove();
    if (inputRef.current) inputRef.current.value = "";
  };

  const stateClasses = isDragging
    ? "bg-[#E6EEFC] border-2 border-dashed border-[#1E4FB8]"
    : error
      ? "bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]"
      : "bg-[#F0F5FE] border-2 border-dashed border-[#1E4FB8]/40 hover:border-[#1E4FB8]";

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload your CV"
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
        className={`w-full rounded-[12px] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer select-none text-center ${stateClasses}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) onSelect(selected);
          }}
          className="hidden"
        />

        {file ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center shadow-sm text-[#1E4FB8]">
              <FileIcon size={24} strokeWidth={2} />
            </div>
            <span className="font-chivo font-medium text-base text-[#0B1F44] break-all">{file.name}</span>
            <span className="font-chivo text-xs text-[#6B7280]">
              {(file.size / 1024).toFixed(1)} KB · PDF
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
              Drag & drop your CV here, or{" "}
              <span className="text-[#1E4FB8] font-medium underline">browse files</span>
            </p>
            <p className="font-chivo text-xs text-[#6B7280] leading-4">
              PDF only · file size limit applies (max 10MB)
            </p>
          </>
        )}
      </div>
      {error && <p className="text-xs text-[#DC2626] -mt-3">{error}</p>}
    </>
  );
}
