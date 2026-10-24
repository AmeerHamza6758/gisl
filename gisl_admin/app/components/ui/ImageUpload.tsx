"use client";

import React, { useRef, useState, useEffect, type DragEvent, type ChangeEvent } from "react";

export interface ImageUploadProps {
  id?: string;
  label?: string;
  value?: string | null;
  file?: File | null;
  onChange?: (file: File | null, previewUrl: string | null) => void;
  onRemove?: () => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  accept?: string;
  maxSizeMB?: number;
  className?: string;
  containerClassName?: string;
}

export default function ImageUpload({
  id,
  label = "Event Logo Picture",
  value = null,
  file = null,
  onChange,
  onRemove,
  required = false,
  disabled = false,
  error,
  helperText = "Upload high-resolution event logo (SVG, PNG, JPG, or WebP up to 5MB).",
  accept = "image/png,image/jpeg,image/svg+xml,image/webp",
  maxSizeMB = 5,
  className = "",
  containerClassName = "",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localPreview, setLocalPreview] = useState<string | null>(null);
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string; type: string } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setLocalPreview(objectUrl);
      setFileDetails({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type.split("/")[1]?.toUpperCase() || "IMAGE",
      });
      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    } else if (value) {
      setLocalPreview(value);
      setFileDetails(null);
    } else {
      setLocalPreview(null);
      setFileDetails(null);
    }
  }, [file, value]);

  const handleProcessFile = (selectedFile: File) => {
    setValidationError(null);

    // Validate size
    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setValidationError(`File size exceeds ${maxSizeMB}MB limit.`);
      return;
    }

    // Validate type
    if (!selectedFile.type.startsWith("image/")) {
      setValidationError("Please select a valid image file (SVG, PNG, JPG, or WebP).");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setLocalPreview(objectUrl);
    setFileDetails({
      name: selectedFile.name,
      size: `${(selectedFile.size / 1024).toFixed(1)} KB`,
      type: selectedFile.type.split("/")[1]?.toUpperCase() || "IMAGE",
    });

    if (onChange) {
      onChange(selectedFile, objectUrl);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      handleProcessFile(selected);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      handleProcessFile(dropped);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalPreview(null);
    setFileDetails(null);
    setValidationError(null);
    if (inputRef.current) inputRef.current.value = "";
    if (onRemove) {
      onRemove();
    }
    if (onChange) {
      onChange(null, null);
    }
  };

  const currentError = error || validationError;

  return (
    <div className={`flex flex-col gap-2 w-full ${containerClassName}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="font-chivo text-sm font-medium text-[#0B1F44] select-none flex items-center gap-1">
            <span>{label}</span>
            {required && <span className="text-[#DC2626] font-bold">*</span>}
          </label>
          <span className="font-chivo text-xs text-[#94A3B8]">SVG, PNG, JPG, WebP</span>
        </div>
      )}

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={handleFileChange}
        className="hidden"
      />

      {localPreview ? (
        <div className="w-full bg-[#F8FAFC] border-2 border-solid border-[#E2E8F0] rounded-[16px] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all">
          <div className="flex items-center gap-4 min-w-0 w-full sm:w-auto">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={localPreview}
                alt="Event Logo Preview"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <span className="font-montserrat font-bold text-sm text-[#0B1F44] truncate" title={fileDetails?.name || "Event Logo"}>
                {fileDetails?.name || "Current Event Logo"}
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {fileDetails ? (
                  <>
                    <span className="px-2 py-0.5 rounded-md bg-[#E6EEFC] text-[#1E4FB8] text-[11px] font-bold tracking-wider uppercase">
                      {fileDetails.type}
                    </span>
                    <span className="font-chivo text-xs text-[#64748B]">
                      {fileDetails.size}
                    </span>
                  </>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold tracking-wider uppercase">
                    Active Logo
                  </span>
                )}
              </div>
              <span className="font-chivo text-xs text-[#94A3B8]">
                Ready to upload to cloud storage
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold font-chivo text-[#1E4FB8] bg-[#E6EEFC] hover:bg-[#1E4FB8] hover:text-white transition-all cursor-pointer shadow-xs disabled:opacity-50"
            >
              Change Picture
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={handleRemove}
              className="px-3 py-2 rounded-xl text-xs font-semibold font-chivo text-[#DC2626] hover:bg-red-50 transition-all cursor-pointer disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setIsDragging(false);
          }}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`w-full rounded-[16px] p-6 sm:p-8 flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer select-none text-center ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          } ${
            isDragging
              ? "bg-[#E6EEFC] border-2 border-dashed border-[#1E4FB8] shadow-sm"
              : currentError
              ? "bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]"
              : "bg-[#F8FAFC] border-2 border-dashed border-[#CBD5E1] hover:border-[#1E4FB8] hover:bg-[#F0F5FE]"
          } ${className}`}
        >
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-xs text-[#1E4FB8] border border-[#E2E8F0]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>

          <div className="flex flex-col gap-1 text-center">
            <p className="font-chivo text-sm text-[#0B1F44]">
              Drag & drop event logo picture here, or{" "}
              <span className="text-[#1E4FB8] font-bold underline">browse files</span>
            </p>
            <p className="font-chivo text-xs text-[#64748B]">
              Supports SVG, PNG, JPG, or WebP (max {maxSizeMB}MB)
            </p>
          </div>
        </div>
      )}

      {currentError ? (
        <p role="alert" className="font-chivo text-xs font-medium text-[#DC2626]">
          {currentError}
        </p>
      ) : helperText ? (
        <p className="font-chivo text-xs text-[#94A3B8]">{helperText}</p>
      ) : null}
    </div>
  );
}
