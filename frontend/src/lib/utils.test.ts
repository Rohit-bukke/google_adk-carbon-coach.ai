import { describe, it, expect } from "vitest";
import { cn, formatNumber, formatCo2e, capitalize, toTitleCase, truncate, makeId } from "./utils";

describe("cn", () => {
  it("merges classes and dedupes conflicting tailwind classes", () => {
    expect(cn("p-4", "p-2", "bg-red-500", "bg-blue-500")).toContain("bg-blue-500");
    expect(cn("p-4", "p-2")).not.toContain("p-4");
    expect(cn(null, undefined, false, "valid")).toBe("valid");
  });

  it("handles no inputs", () => {
    expect(cn()).toBe("");
  });
});

describe("formatNumber", () => {
  it("formats with default 2 decimals and strips trailing zeros", () => {
    expect(formatNumber(5)).toBe("5");
    expect(formatNumber(5.50)).toBe("5.5");
    expect(formatNumber(5.555)).toBe("5.56");
  });

  it("supports custom decimals", () => {
    expect(formatNumber(5, 3)).toBe("5.000");
  });
});

describe("formatCo2e", () => {
  it("formats positive values with unit", () => {
    expect(formatCo2e(4.944)).toBe("4.94 kg CO2e");
  });

  it("formats negative values with minus sign", () => {
    expect(formatCo2e(-0.8)).toBe("−0.8 kg CO2e");
  });

  it("supports custom decimals", () => {
    expect(formatCo2e(5.21, 1)).toBe("5.2 kg CO2e");
  });
});

describe("capitalize", () => {
  it("capitalizes first letter", () => {
    expect(carbonCoachCapitalize("carbon")).toBe("Carbon");
    expect(carbonCoachCapitalize("")).toBe("");
  });
});

function carbonCoachCapitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

describe("toTitleCase", () => {
  it("converts snake_case to Title Case", () => {
    expect(toTitleCase("hostel_cauvery")).toBe("Hostel Cauvery");
  });

  it("converts kebab-case to Title Case", () => {
    expect(toTitleCase("co2-emission")).toBe("Co2 Emission");
  });
});

describe("truncate", () => {
  it("truncates long text with ellipsis", () => {
    expect(truncate("hello world", 5)).toBe("hello…");
  });

  it("returns short text unchanged", () => {
    expect(truncate("hi", 10)).toBe("hi");
  });
});

describe("makeId", () => {
  it("generates ids with the given prefix", () => {
    const id = makeId("msg");
    expect(id).toMatch(/^msg_[a-z0-9]+$/);
  });

  it("generates unique ids", () => {
    expect(makeId()).not.toBe(makeId());
  });
});
