import * as React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";

interface LayoutProps {
  children?: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen flex-col">
      <Navbar onSidebarToggle={() => setIsSidebarOpen((prev) => !prev)} />
      <div className="flex-1 relative">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className="lg:pl-64 overflow-y-auto bg-background min-h-[calc(100vh-4rem)]">
          <div className="p-4 lg:p-6">{children ?? <Outlet />}</div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
