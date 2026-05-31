import Link from "next/link";

const links = [
  ["/dashboard", "Dashboard"],
  ["/dashboard/jobs", "Jobs"],
  ["/dashboard/candidates", "Candidates"],
  ["/dashboard/workflows", "Workflows"],
  ["/dashboard/analytics", "Analytics"]
];

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-6 md:block">
        <div className="text-lg font-semibold">AI Recruitment</div>
        <nav className="mt-8 grid gap-2">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="md:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
