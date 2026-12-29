import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useThemeStore } from "@/store/useThemeStore";
import { useUserStore } from "@/store/useUserStore";
import { Button } from "@/components/ui/button";
import {
  Home,
  MessageCircle,
  BarChart3,
  Users,
  List,
  Settings,
  Moon,
  Sun,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES, SUPPORTED_LANGUAGES } from "@/lib/constants";

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: SidebarItem[] = [
  { label: "Home", href: ROUTES.HOME, icon: Home },
  { label: "Chat", href: ROUTES.CHAT, icon: MessageCircle },
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: BarChart3 },
  { label: "Leaderboard", href: ROUTES.LEADERBOARD, icon: Users },
  { label: "Activities", href: ROUTES.ACTIVITIES, icon: List },
];

export function Sidebar({ className, isOpen, onClose }: { className?: string; isOpen: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { theme, setTheme } = useThemeStore();
  const { language, setLanguage } = useUserStore();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const handleNav = (href: string) => {
    navigate(href);
    onClose();
  };

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 border-r border-input bg-background transition-transform duration-300 transform -translate-x-full lg:translate-x-0 lg:static lg:border-0 lg:z-0",
        isOpen ? "translate-x-0" : "",
        className
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between border-b border-input px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-carbon-600 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold tracking-tight">{import.meta.env.VITE_APP_NAME ?? "Carbon Coach"}</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 text-muted-foreground hover:bg-accent rounded-md"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = typeof window !== "undefined" && window.location.pathname === item.href;
            return (
              <button
                key={item.label}
                onClick={() => handleNav(item.href)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-carbon-600/10 text-carbon-600 border border-carbon-600/20"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
                aria-pressed={isActive}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-input pt-4 px-6 space-y-4">
          {/* Language switcher */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground">Language</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-transparent border-none text-sm text-foreground focus:ring-0 pl-1"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Theme toggle */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground">Theme</span>
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="p-1.5 text-muted-foreground hover:bg-accent rounded-md"
                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-input p-6 flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.SETTINGS)} className="flex-1">
            <Settings className="h-4 w-4 mr-2" /> Settings
          </Button>
          <Button variant="destructive" size="sm" onClick={() => navigate(ROUTES.HOME)}>
            <LogOut className="h-4 w-4 mr-2" /> Sign out
          </Button>
        </div>
      </div>
    </aside>
  );
}
