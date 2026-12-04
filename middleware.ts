import { type NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add security headers to all responses
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  
  // Content Security Policy - restrictive by default
  // script-src-elem allows inline scripts (like themeScript in layout.tsx)
  // script-src-attr blocks inline event handlers for extra security
  // unsafe-eval has been removed - not needed even in development (React DevTools available in browser)
  const scriptSrcElem = "'self' 'unsafe-inline' cdn.jsdelivr.net";
  
  response.headers.set(
    "Content-Security-Policy",
    `default-src 'self'; script-src 'self' cdn.jsdelivr.net; script-src-elem ${scriptSrcElem}; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://; frame-ancestors 'none';`
  );

  return response;
}

export const config = {
  matcher: ["/:path*"],
};
