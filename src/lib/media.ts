// Every guest-facing picture lives in this repository under public/media, so a fresh copy of the
// repository serves the invitation unchanged. The intro film is too large for a Git commit here,
// so it is read from the invitation's own asset store first and from the repository's copy on
// GitHub when that store is absent (a fresh import, a different host).
export const MEDIA = {
  damask: "/media/opening-damask.webp",
  card: "/media/opening-card.webp",
  thread: "/media/royal-ivory-thread.webp",
  arch: "/media/royal-ivory-arch.webp",
} as const;

export const REPO_VIDEO =
  "https://raw.githubusercontent.com/AslamNoushad22/screenshot-to-life-43/main/public/media/invitation-intro.mp4";
