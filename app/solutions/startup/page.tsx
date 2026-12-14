import { redirect } from "next/navigation";

// Duplicate of /solutions/startup-hub (the canonical URL linked from the
// nav menu). Redirecting instead of maintaining two copies of the same page.
export default function StartupSolutionRedirect() {
  redirect("/solutions/startup-hub");
}
