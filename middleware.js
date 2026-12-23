import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Everything that shows saved documents. The "create" pages stay open to visitors.
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/resume/((?!create).+)",
  "/cover-letter",
  "/cover-letter/((?!create).+)",
  "/networking-email/((?!create).+)",
]);

export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) auth().protect();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
