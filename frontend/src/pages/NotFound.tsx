import * as React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <Card className="w-full max-w-md shadow-card">
        <CardHeader className="text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
          <CardTitle className="text-2xl">Page not found</CardTitle>
          <CardDescription className="text-muted-foreground">The page you're looking for doesn't exist.</CardDescription>
        </CardHeader>
        <CardContent className="text-center pt-0">
          <Link to="/" className="Button">
            <Button>Go Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
