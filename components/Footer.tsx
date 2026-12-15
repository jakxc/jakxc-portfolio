"use client";

import { use } from "react";
import { io } from "next/cache";

export default function Footer() {
  use(io());
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 py-6 text-center text-xs">
      <p className="font-display text-sm">
        © Copyright {currentYear} - jakxc
      </p>
    </footer>
  );
}

// Keeps the static shell the same size as the hydrated footer so there's no
// layout shift while `io()` suspends during prerendering.
Footer.Fallback = function FooterFallback() {
  return (
    <footer className="px-6 py-6 text-center text-xs">
      <p className="font-display text-sm">&nbsp;</p>
    </footer>
  );
};