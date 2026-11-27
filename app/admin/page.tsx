export const instant = false;

import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import LogoutButton from "./LogoutButton";

const stats = [
  { title: "Total AI Tools", value: "6", icon: "🤖" },
  { title: "Blog Articles", value: "3", icon: "📝" },
  { title: "Free Utilities", value: "4", icon: "🛠️" },
  { title: "Website Status", value: "Online", icon: "🌐" },
];

const sections = [
  {
    title: "Manage AI Tools",
    description: "Add, edit and manage AI tools in your database.",
    icon: "🤖",
    link: "/admin/tools",
  },
  {
    title: "Manage Blog",
    description: "View and manage your blog articles.",
    icon: "📝",
    link: "/blog",
  },
  {
    title: "Manage Utilities",
    description: "View your free online tools.",
    icon: "🛠️",
    link: "/utilities/word-counter",
  },
  {
    title: "View Website",
    description: "Open your public website.",
    icon: "🌍",
    link: "/",
  },
];

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  const secret = process.env.AUTH_SECRET;

  if (!token || !secret) {
    redirect("/admin/login");
  }

  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key);

    if (payload.role !== "admin") {
      redirect("/admin/login");
    }
  } catch {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r border-white/10 bg-slate-900 p-6 md:block">
          <Link href="/" className="text-2xl font-bold">
            Global <span className="text-cyan-400">AI Hub</span>
          </Link>

          <p className="mb-8 mt-2 text-xs text-slate-500">
            ADMINISTRATION PANEL
          </p>

          <nav className="space-y-3">
            <Link href="/admin" className="block rounded-xl bg-cyan-400/10 px-4 py-3 text-cyan-400">
              🏠 Dashboard
            </Link>
            <Link href="/admin/tools" className="block rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5">
              🤖 AI Tools
            </Link>
            <Link href="/blog" className="block rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5">
              📝 Blog Articles
            </Link>
            <Link href="/utilities/word-counter" className="block rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5">
              🛠️ Utilities
            </Link>
            <Link href="/" className="block rounded-xl px-4 py-3 text-slate-300 hover:bg-white/5">
              🌍 View Website
            </Link>
          </nav>
        </aside>

        <section className="min-w-0 flex-1 p-5 md:p-10">
          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-cyan-400">GLOBAL AI HUB</p>
              <h1 className="mt-2 text-3xl font-bold">Admin Dashboard</h1>
              <p className="mt-2 text-sm text-slate-400">
                Welcome to your website control panel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="rounded-xl border border-white/10 px-5 py-3 text-sm hover:bg-white/10"
              >
                View Website ↗
              </Link>

              <LogoutButton />
            </div>
          </header>

          <div className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-white/10 bg-slate-900 p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <p className="mt-5 text-3xl font-bold text-cyan-400">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <h2 className="mb-5 text-xl font-bold">Website Management</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            {sections.map((section) => (
              <Link
                href={section.link}
                key={section.title}
                className="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:border-cyan-400/50 hover:bg-slate-800"
              >
                <span className="text-3xl">{section.icon}</span>
                <h3 className="mt-4 text-lg font-bold">{section.title}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {section.description}
                </p>
                <p className="mt-5 text-sm font-semibold text-cyan-400">
                  Open Section →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
            <h3 className="font-semibold text-amber-300">
              Important Notice
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Your admin dashboard is protected by server-side session verification.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
