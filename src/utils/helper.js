export function formatFileSize(size) {
  if (!size) return "0 KB";
  if (size > 1024 * 1024) {
    return `${(size / 1024 / 1024).toFixed(2)} MB`;
  }
  return `${(size / 1024).toFixed(2)} KB`;
}

export function formatScore(score) {
  return `${Math.round(score)}/100`;
}
