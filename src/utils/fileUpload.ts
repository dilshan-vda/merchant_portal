export type UploadedFile = {
  file: File;
  uploadedAt: Date;
};

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatUploadedTime(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Uploaded just now";
  if (seconds < 3600) return `Uploaded ${Math.floor(seconds / 60)} min ago`;
  return `Uploaded ${Math.floor(seconds / 3600)} hr ago`;
}

export const ACCEPTED_FILE_TYPES = ".pdf,.png,.jpg,.jpeg";
export const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
];
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export function isAcceptedFile(file: File): boolean {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const validExtensions = ["pdf", "png", "jpg", "jpeg"];
  return (
    ACCEPTED_MIME_TYPES.includes(file.type) ||
    (extension !== undefined && validExtensions.includes(extension))
  );
}
