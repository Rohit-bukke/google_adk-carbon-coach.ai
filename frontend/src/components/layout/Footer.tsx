import { BarChart2, Github } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-input bg-background/50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-carbon-600 flex items-center justify-center">
              <BarChart2 className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">{import.meta.env.VITE_APP_NAME ?? "Carbon Coach"}</span>
          </div>
          <div className="text-xs text-muted-foreground">
            v{import.meta.env.VITE_APP_VERSION ?? "1.0.0"} &middot; Built for sustainable campuses
          </div>

          <div className="flex items-center gap-4 text-sm">
            <a
              href={ROUTES.ANALYTICS}
              className="text-muted-foreground hover:text-carbon-600 transition-colors"
            >
              Analytics
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-carbon-600 transition-colors flex items-center gap-1"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

