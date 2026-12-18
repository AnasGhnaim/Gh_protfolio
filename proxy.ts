import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends "/" to /en or /ar (saved choice, then browser language, then English)
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next.js internals and files such as images (anything with a dot)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
