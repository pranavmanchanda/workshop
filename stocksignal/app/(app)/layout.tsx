import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { MobileNav } from "@/components/layout/MobileNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex flex-1 flex-col md:pl-[var(--sidebar-w)]">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-5 pb-20 md:pb-5">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
