// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

/**
 * Redirect unauthenticated users to /login.
 * Allow public paths: /login, /api/auth/*, static assets (_next, favicon, etc).
 *
 * If you later want to allow specific public pages (like /public), add them to publicPaths.
 */
const publicPaths = [
  "/login",
  "/api/auth",
  "/api/auth/", // safety
  "/favicon.ico",
  "/robots.txt",
];

export default withAuth(
  // middleware handler (we don't need to customize the response here because
  // withAuth's authorized callback below controls access)
  () => NextResponse.next(),
  {
    callbacks: {
      // `token` will be present when user has a valid session
      authorized: ({ token }) => {
        return !!token;
      },
    },
    // when withAuth redirects, it sends user to /api/auth/signin by default.
  }
);

// only run middleware for page routes (not API/_next/static)
export const config = {
  matcher: [
    /*
     * Protect everything except:
     * - static assets and Next internals (_next)
     * - the login page itself
     * - the auth API routes
     */
      "/((?!_next|favicon.ico|assets|api/auth|static|.*\\.svg|.*\\.png|.*\\.jpg|login).*)",
  ],
};
