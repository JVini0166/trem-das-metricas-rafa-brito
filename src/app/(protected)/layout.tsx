"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import SidebarLink from "../components/SidebarLink";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await res.json();
        setIsAuth(Boolean(data?.authenticated));
      } catch {
        setIsAuth(false);
      }
    };
    check();
  }, []);

  useEffect(() => {
    if (isAuth === false) {
      window.location.href = "/";
    }
  }, [isAuth]);

  const handleLinkClick = (path: string) => {
    router.push(path);
    setSidebarOpen(false);
  };

  if (isAuth === null) {
    return null;
  }

  return (
    <div className="min-h-screen w-full flex" style={{ backgroundColor: "#fdf7f3" }}>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#d7312c] px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Image src="/logo.png" alt="Logo" width={40} height={40} className="mx-2" />
        <div className="w-10"></div>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 z-50 h-screen w-[260px] shrink-0 flex flex-col transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `} style={{ backgroundColor: "#d7312c" }}>
        <div className="flex flex-col items-center gap-2 px-5 py-6 border-b border-white/10">
          <Image src="/logo.png" alt="Logo" width={420} height={420} />
        </div>
        <nav className="flex-1 py-4">
          <SidebarLink label="Dashboard" active={pathname?.startsWith("/dashboard")} onClick={() => handleLinkClick("/dashboard")} />
          <SidebarLink label="Projetos" active={pathname?.startsWith("/projects")} onClick={() => handleLinkClick("/projects")} />
          <SidebarLink label="Minha Equipe" active={pathname?.startsWith("/team")} onClick={() => handleLinkClick("/team")} />
          <SidebarLink label="Sobre" active={pathname?.startsWith("/about")} onClick={() => handleLinkClick("/about")} />
        </nav>
        <form action="/api/auth/logout" method="post" className="px-4 py-4 border-t border-white/10">
          <button className="w-full h-11 rounded-lg font-semibold text-[#d7312c] bg-white hover:bg-white/95 transition cursor-pointer">
            Sair
          </button>
        </form>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-6 pt-20 lg:pt-6">{children}</main>
    </div>
  );
}



