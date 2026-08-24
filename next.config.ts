import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next re-encodes to WebP at quality 75 by default, which is tuned for
     * photographs. App screenshots are the opposite case: 1px UI strokes, small
     * text and flat fills, all of which 75 visibly smears. 90 is the value the
     * Leaseting captures and the generated-document plates are served at, and
     * Next rejects any `quality` prop not listed here.
     */
    qualities: [75, 90],
  },
};

export default nextConfig;
