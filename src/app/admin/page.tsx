import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import "@/styles/admin.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/** Content admin panel. Talks to the separate backend (backend/); see README. */
export default function AdminPage() {
  return <AdminApp />;
}
