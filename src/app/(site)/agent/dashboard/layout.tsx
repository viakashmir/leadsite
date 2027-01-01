import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import { requireAgent } from "@/lib/auth";
import LogoutButton from "@/components/agent/LogoutButton";

// Private area: keep it out of search results even if a URL leaks.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AgentDashboardLayout({ children }: { children: React.ReactNode }) {
  const agent = await requireAgent();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <div>
          <p className="text-sm text-zinc-500">Welcome back,</p>
          <p className="font-semibold text-zinc-900">{agent.companyName}</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/agent/dashboard/wallet" className="text-right">
            <p className="text-xs text-zinc-500">Credit balance</p>
            <p className="text-lg font-bold text-brand">{agent.credits}</p>
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[180px_1fr]">
        <nav className="flex gap-4 border-b border-zinc-200 pb-3 text-sm font-medium text-zinc-600 md:flex-col md:border-b-0 md:border-r md:pb-0 md:pr-4">
          <Link href="/agent/dashboard" className="hover:text-brand">
            Overview
          </Link>
          <Link href="/agent/dashboard/leads" className="hover:text-brand">
            Browse Leads
          </Link>
          <Link href="/agent/dashboard/packages" className="hover:text-brand">
            My Packages
          </Link>
          <Link href="/agent/dashboard/wallet" className="hover:text-brand">
            Wallet
          </Link>
          <Link href="/agent/dashboard/profile" className="hover:text-brand">
            Profile
          </Link>
        </nav>
        <div>{children}</div>
      </div>
    </div>
  );
}
