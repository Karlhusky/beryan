import type { CSSProperties } from "react";

const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/**
 * Deployment sub-path, e.g. "/beryan" on GitHub Pages project sites.
 * Empty for local development and custom domains.
 */
export const basePath =
  rawBasePath && !rawBasePath.startsWith("/") ? `/${rawBasePath}` : rawBasePath;

/** Prefix a file in `public/` with the deployment base path. */
export function asset(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Stagger helper for reveal-on-scroll elements.
 * Consumed by CSS as `transition-delay: var(--reveal-delay)`.
 */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
