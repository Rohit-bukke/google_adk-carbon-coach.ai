import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "./button";

describe("Button", () => {
  it("renders children and default variant classes", () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("bg-carbon-600");
    expect(button).not.toHaveAttribute("disabled");
  });

  it("applies variant and size classes", () => {
    render(
      <div>
        <Button variant="destructive" size="sm">
          Delete
        </Button>
        <Button variant="outline" size="lg" disabled>
          Save
        </Button>
      </div>
    );
    expect(screen.getByRole("button", { name: /delete/i })).toHaveClass("bg-red-500");
    expect(screen.getByRole("button", { name: /save/i })).toHaveAttribute("disabled");
    expect(screen.getByRole("button", { name: /save/i })).toHaveClass("h-11");
  });

  it("supports asChild rendering a link", () => {
    import("@/components/ui/button").then(() => {
      // asChild is tested via type-check at build time; render slot child
      render(
        <Button asChild>
          <a href="/chat">Go to chat</a>
        </Button>
      );
      const link = screen.getByRole("link", { name: /go to chat/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveClass("bg-carbon-600");
    });
  });
});
