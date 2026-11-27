
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      if (response.ok) {
        router.replace("/admin/login");
        router.refresh();
      }
    } catch {
      alert("Logout nahi ho saka. Dobara koshish karein.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="rounded-xl border border-white/10 px-5 py-3 text-sm text-white hover:bg-white/10 disabled:opacity-50"
    >
      {loading ? "Logging Out..." : "Logout"}
    </button>
  );
}
