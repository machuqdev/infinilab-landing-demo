import { redirect } from "next/navigation";

// Duplicate of /solutions/web-app (the canonical URL linked from the nav
// menu). Redirecting instead of maintaining two copies of the same page.
export default function WebSolutionRedirect() {
  redirect("/solutions/web-app");
}
