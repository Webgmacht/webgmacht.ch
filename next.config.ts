import type { NextConfig } from "next";

// Security: Removed unsafe .env.local file reading from build config
// Next.js automatically loads .env.local - no need to manually read files
// NO_PROXY should be set directly in .env.local for development

const nextConfig: NextConfig = {
  // Using default Tailwind CSS loader (no Turbopack to avoid build issues on Netlify)
  
  // Security headers for all responses
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-Frame-Options",
          value: "DENY",
        },
        {
          key: "X-XSS-Protection",
          value: "1; mode=block",
        },
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        {
          key: "Permissions-Policy",
          value: "geolocation=(), microphone=(), camera=()",
        },
      ],
    },
  ],
};

export default nextConfig;

