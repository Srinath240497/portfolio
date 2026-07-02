/** POST a resume_download event; failures are ignored so the download is never blocked. */
export function trackResumeDownload(): void {
  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event: "resume_download" }),
    keepalive: true,
  }).catch(() => {});
}
