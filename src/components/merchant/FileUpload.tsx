import { useId, useRef, useState } from "react";
import {
  HiCloudArrowUp,
  HiDocumentText,
  HiIdentification,
  HiTrash,
} from "react-icons/hi2";
import type { UploadedFile } from "../../utils/fileUpload";
import {
  ACCEPTED_FILE_TYPES,
  formatFileSize,
  formatUploadedTime,
  isAcceptedFile,
  MAX_FILE_SIZE_MB,
} from "../../utils/fileUpload";

type FileUploadProps = {
  label: string;
  value: UploadedFile | null;
  onChange: (value: UploadedFile | null) => void;
  maxSizeMb?: number;
  uploadLinkText?: string;
  showDragDrop?: boolean;
  variant?: "default" | "compact";
};

export function FileUpload({
  label,
  value,
  onChange,
  maxSizeMb = MAX_FILE_SIZE_MB,
  uploadLinkText = "Upload a file",
  showDragDrop = true,
  variant = "default",
}: FileUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const maxSizeBytes = maxSizeMb * 1024 * 1024;

  function validateAndSet(file: File) {
    if (!isAcceptedFile(file)) {
      setError("Only PDF, PNG, and JPG files are allowed.");
      return;
    }

    if (file.size > maxSizeBytes) {
      setError(`File must be smaller than ${maxSizeMb}MB.`);
      return;
    }

    setError(null);
    onChange({ file, uploadedAt: new Date() });
  }

  function handleFileSelect(fileList: FileList | null) {
    const file = fileList?.[0];
    if (!file) return;
    validateAndSet(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    handleFileSelect(e.dataTransfer.files);
  }

  function handleRemove() {
    setError(null);
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <p className="merchant-label">{label}</p>

      {value ? (
        <div className="merchant-input-group flex items-center gap-3 px-4 py-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-50 to-brand-100/80">
            <HiDocumentText className="size-5 text-brand-500" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {value.file.name}
            </p>
            <p className="text-sm text-slate-500">
              {formatFileSize(value.file.size)} •{" "}
              {formatUploadedTime(value.uploadedAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-slate-600"
            aria-label={`Remove ${value.file.name}`}
          >
            <HiTrash className="size-5" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={
            showDragDrop
              ? (e) => {
                  e.preventDefault();
                  setDragging(true);
                }
              : undefined
          }
          onDragLeave={showDragDrop ? () => setDragging(false) : undefined}
          onDrop={showDragDrop ? handleDrop : undefined}
          className={
            variant === "compact"
              ? `merchant-tile flex items-center gap-4 px-4 py-4 ${
                  dragging ? "merchant-tile-selected" : ""
                }`
              : `rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
                  dragging
                    ? "border-brand-500 bg-brand-50/80"
                    : "border-brand-200/60 bg-white/50 backdrop-blur-sm"
                }`
          }
        >
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            accept={ACCEPTED_FILE_TYPES}
            className="sr-only"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
          {variant === "compact" ? (
            <>
              <HiIdentification
                className="size-8 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <div className="text-left">
                <p className="text-sm text-slate-600">
                  <label
                    htmlFor={inputId}
                    className="cursor-pointer font-semibold text-brand-500 hover:text-brand-600"
                  >
                    {uploadLinkText}
                  </label>
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  PDF, PNG, JPG up to {maxSizeMb}MB
                </p>
              </div>
            </>
          ) : (
            <>
              <HiCloudArrowUp
                className="mx-auto size-8 text-brand-500"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-slate-600">
                <label
                  htmlFor={inputId}
                  className="cursor-pointer font-semibold text-brand-500 hover:text-brand-600"
                >
                  {uploadLinkText}
                </label>
                {showDragDrop && " or drag and drop"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                PDF, PNG, JPG up to {maxSizeMb}MB
              </p>
            </>
          )}
        </div>
      )}

      {error && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
