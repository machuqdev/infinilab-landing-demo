import { redirect } from "next/navigation";

// This route used to hold a duplicate of the AI & Intelligent Automation
// page. The canonical URL (linked from the nav menu) is /solutions/ai-automation,
// so we redirect here to avoid two pages with the same content.
export default function AISolutionRedirect() {
  redirect("/solutions/ai-automation");
}
