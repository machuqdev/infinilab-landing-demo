import { redirect } from "next/navigation";

// Duplicate of /solutions/mobile-app (the canonical URL linked from the
// nav menu). Redirecting instead of maintaining two copies of the same page.
export default function MobileSolutionRedirect() {
  redirect("/solutions/mobile-app");
}
