import type { NextConfig } from "next";

// Load NO_PROXY for corporate network proxy bypass during development
// This ensures Supabase can be reached through the corporate proxy
if (process.env.NODE_ENV === "development" && !process.env.NO_PROXY?.includes("supabase")) {
  const path = require("path");
  const fs = require("fs");
  const envPath = path.join(__dirname, ".env.local");

  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    envContent.split("\n").forEach((line: string) => {
      if (line.startsWith("NO_PROXY=")) {
        const value = line.slice(9);
        process.env.NO_PROXY = value;
      }
    });
  }
}

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;

