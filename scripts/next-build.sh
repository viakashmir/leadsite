#!/bin/sh
# Production build entry (called by `npm run build`).
#
# Hostinger's Node.js hosting builds inside the account's shared container,
# which caps the account at roughly 140 threads in total, shared with every
# other app running on it. The server exposes 64 CPUs, and Next.js sizes its
# native thread pools and build workers from that, so a plain `next build`
# blows the cap within a second (spawn EAGAIN). Turbopack also cannot start
# its PostCSS helper process there at all ("node process exited before we
# could connect to it").
#
# So on a big shared host: pin the build to 2 CPUs (native pools follow the
# CPU affinity), use webpack, and run a single build worker
# (NEXT_LOW_PROC_BUILD, read in next.config.ts). Elsewhere (Vercel, Netlify,
# a laptop) this is a normal webpack build.
set -e
CPUS=$(nproc 2>/dev/null || echo 1)
if command -v taskset >/dev/null 2>&1 && [ "$CPUS" -gt 8 ]; then
  echo "[next-build] $CPUS CPUs visible: 2 CPUs, 1 worker, pages render on first visit"
  export NEXT_LOW_PROC_BUILD=1
  # Prerendering ~2,000 pages at build takes 15-35 min with one worker and
  # pushes the account to its memory ceiling (the build gets SIGKILLed and the
  # other apps on the account feel it). Public pages use revalidate = false, so
  # each one renders once on its first visit and is then served from the cache
  # until the next deploy: same HTML, light build.
  export SKIP_PRERENDER=1
  # Keep the build's heap small: the account shares a ~4 GB memory ceiling with
  # the other apps on it, and the host SIGKILLs the build when it is reached.
  export NODE_OPTIONS="--max-old-space-size=1536 ${NODE_OPTIONS:-}"
  exec taskset -c 0-1 next build --webpack
fi
exec next build --webpack
