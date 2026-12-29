import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useThemeStore } from "@/store/useThemeStore";
import { useUserStore } from "@/store/useUserStore";
import { SUPPORTED_LANGUAGES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Settings() {
  const { theme, setTheme } = useThemeStore();
  const { userId, sessionId, language, setLanguage, setUserId, setGroupId, groupId } = useUserStore();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Settings</h2>
      <p className="text-muted-foreground">Configure your Carbon Coach experience.</p>

      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <Label htmlFor="theme">Theme</Label>
              <p className="text-xs text-muted-foreground">Choose your preferred color scheme.</p>
            </div>
            <Switch
              id="theme"
              checked={isDark}
              onCheckedChange={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle dark mode"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle>Session & Identity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="userId">User ID</Label>
              <Input
                id="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g. student_101"
              />
              <p className="text-xs text-muted-foreground">Your persistent identifier across devices.</p>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="groupId">Group / Hostel</Label>
              <Input
                id="groupId"
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                placeholder="e.g. Hostel_Cauvery"
              />
              <p className="text-xs text-muted-foreground">Used for campus leaderboard grouping.</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="sessionId">Session ID</Label>
            <Input id="sessionId" value={sessionId} readOnly className="bg-muted" />
            <p className="text-xs text-muted-foreground">Current conversation session.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle>Language</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">Responses are generated in your chosen language.</p>
          <div className="flex flex-wrap gap-2">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? "default" : "outline"}
                onClick={() => setLanguage(lang.code)}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <span>{lang.native}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="outline">Save Changes</Button>
      </div>
    </div>
  );
}
