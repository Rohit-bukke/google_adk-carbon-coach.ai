import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { useThemeStore } from "@/store/useThemeStore";
import { Button } from "@/components/ui/button";
import { Menu, Home, MessageCircle, BarChart3, Users, List, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";

interface NavbarProps {
  onSidebarToggle: () => void;
}

const NAV_ITEMS: { label: string; href: string; icon: React.ElementType }[] = [
  { label: "Home", href: ROUTES.HOME, icon: Home },
  { label: "Chat", href: ROUTES.CHAT, icon: MessageCircle },
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: BarChart3 },
  { label: "Leaderboard", href: ROUTES.LEADERBOARD, icon: Users },
  { label: "Activities", href: ROUTES.ACTIVITIES, icon: List },
];

export function Navbar({ onSidebarToggle }: NavbarProps) {
  const location = useLocation();
  const { theme, setTheme } = useThemeStore();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <header className="sticky top-0 z-40 border-b border-input bg-background/80 backdrop-blur-lg">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onSidebarToggle}
            className="md:hidden p-2 text-muted-foreground hover:bg-accent rounded-md"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2"
          >
            <div className="h-8 w-8 rounded-lg bg-carbon-600 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold tracking-tight">{import.meta.env.VITE_APP_NAME ?? "Carbon Coach"}</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-carbon-600 text-white"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="md:hidden p-2 text-muted-foreground hover:bg-accent rounded-md"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link to={ROUTES.CHAT}>
            <Button size="sm">Start Tracking</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
