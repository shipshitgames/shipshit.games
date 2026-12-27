import { redirect } from "next/navigation";

// Clerk sends people here after sign-in; the Asset Lab is the app's only
// signed-in surface.
export default function DashboardPage() {
  redirect("/assets");
}
