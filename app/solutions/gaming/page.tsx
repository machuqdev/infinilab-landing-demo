import { redirect } from "next/navigation";

// Duplicate of /solutions/game-development (the canonical URL linked from
// the nav menu). Redirecting instead of maintaining two copies of the same page.
export default function GamingSolutionRedirect() {
  redirect("/solutions/game-development");
}
