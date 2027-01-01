"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

// next/link that fetches the next page when the visitor points at or touches a
// link, not for every link that scrolls into view. Pages here carry 100+ links:
// each visit was loading 10 to 18 other pages in the background (up to 169 KB on
// a phone), and after a deploy each of those made the server build a page.
export default function Link({ onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [intent, setIntent] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={intent ? null : false}
      onMouseEnter={(e) => {
        setIntent(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntent(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIntent(true);
        onFocus?.(e);
      }}
    />
  );
}
