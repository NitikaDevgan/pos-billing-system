import type { ReactNode } from 'react';

// Line drawings in the style of the printed Sukoon menu, one per category (24×24, stroked).
// Categories are admin-defined, so names that aren't listed fall back to a leaf.
const icons: Record<string, ReactNode> = {
  Chai: (
    <>
      <path d="M5.5 9h13" />
      <path d="M6.2 9h11.6l-1.4 10.6a1.6 1.6 0 0 1-1.6 1.4H9.2a1.6 1.6 0 0 1-1.6-1.4Z" />
      <path d="M10 3.5c-.9 1 .9 2 0 3M14 3.5c-.9 1 .9 2 0 3" />
    </>
  ),
  Coffee: (
    <>
      <path d="M5 10h11v3.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z" />
      <path d="M16 11h1.5a2.2 2.2 0 0 1 0 4.4H16" />
      <path d="M3 21h16" />
      <path d="M9 3.5c-.9 1 .9 2 0 3M12.5 3.5c-.9 1 .9 2 0 3" />
    </>
  ),
  'Cold Coffee': (
    <>
      <path d="M6 7h12l-1.4 12.8a1.6 1.6 0 0 1-1.6 1.4H9a1.6 1.6 0 0 1-1.6-1.4Z" />
      <path d="M6.6 12h10.8" />
      <path d="M13 7l2-5h3" />
      <path d="m9.2 14.6 2.2-.6.6 2.2-2.2.6ZM12.8 16.4l2.2.4-.4 2.2-2.2-.4Z" />
    </>
  ),
  Shakes: (
    <>
      <path d="M7 10h10l-2 7H9Z" />
      <path d="M12 17v4M9 21h6" />
      <path d="M7 10c0-2.4 2.2-4 5-4s5 1.6 5 4" />
      <path d="m14 6 2.5-4" />
      <circle cx="11" cy="4.6" r="1.2" />
    </>
  ),
  Bhel: (
    <>
      <path d="M3 11h18a9 8 0 0 1-18 0Z" />
      <path d="M6 11c1-2.6 3.4-4 6-4s5 1.4 6 4" />
      <path d="m15 8 5-5" />
      <path d="M9 9.5h.01M12 8.5h.01M14 10h.01" />
    </>
  ),
  'Bun Maska': (
    <>
      <path d="M4 14.5a8 6.5 0 0 1 16 0Z" />
      <path d="M3.5 14.5h17v1.8a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2Z" />
      <path d="M9.5 8.5h4.5l.8 2H10.3Z" />
    </>
  ),
  Maggi: (
    <>
      <path d="M3 12h18a9 8 0 0 1-18 0Z" />
      <path d="M7.5 12c0-3 2-3 2 0M10.5 12c0-3 2-3 2 0M13.5 12c0-3 2-3 2 0" />
      <path d="m13 9 8-6M15.5 10 22 6" />
    </>
  ),
  Sandwiches: (
    <>
      <path d="M3 17 12 5l9 12Z" />
      <path d="M5.5 14c1.5-1 2.5 1 4 0s2.5 1 4 0 2.5 1 4 0" />
      <path d="M3 17v2.5h18V17" />
    </>
  ),
  Wraps: (
    <>
      <path d="m4.5 15.5 9-9a3.2 3.2 0 0 1 4.5 4.5l-9 9a3.2 3.2 0 0 1-4.5-4.5Z" />
      <path d="M13.5 6.5a3.2 3.2 0 0 0 4.5 4.5" />
      <path d="m8 13 3 3M10.5 10.5l3 3" />
    </>
  ),
  'Garlic Bread': (
    <>
      <path d="M4 15.5c0-4 6-9.5 11-9.5 3 0 5 1.5 5 3.5 0 4-6 9.5-11 9.5-3 0-5-1.5-5-3.5Z" />
      <path d="m8.5 10.5 2 3M12 8.5l2 3M6.8 13.2l2 3" />
    </>
  ),
  Fries: (
    <>
      <path d="M8 10V4M10.5 10V3M13 10V4M15.5 10V5" />
      <path d="M6 10h12l-1.6 11H7.6Z" />
      <path d="M6.4 12.5c2.8 1.6 8.4 1.6 11.2 0" />
    </>
  ),
  Pasta: (
    <>
      <ellipse cx="12" cy="16" rx="9" ry="4" />
      <path d="M6.5 15.5c1-3.5 10-3.5 11 0" />
      <path d="M9.5 14.5c1-1.5 4-1.5 5 0" />
      <path d="m16.5 3.5-3.5 10" />
    </>
  ),
  Burgers: (
    <>
      <path d="M4 11a8 6 0 0 1 16 0Z" />
      <path d="M3.5 13.5c1.4-1 2.8 1 4.2 0s2.8 1 4.3 0 2.8 1 4.3 0 2.8 1 4.2 0" />
      <path d="M4 16h16v1.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5Z" />
      <path d="M9 7.5h.01M12 6.5h.01M15 7.5h.01" />
    </>
  ),
};

const fallback = (
  <>
    <path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15Z" />
    <path d="M5 19 13 11" />
  </>
);

export function MenuIcon({ category, className }: { category?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[category ?? ''] ?? fallback}
    </svg>
  );
}
