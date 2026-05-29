import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("should merge simple string classes", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("should merge tailwind classes and resolve conflicts", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
    expect(cn("px-2 py-1", "p-4")).toBe("p-4");
  });

  it("should handle conditional classes with objects", () => {
    expect(cn("foo", { bar: true, baz: false })).toBe("foo bar");
  });

  it("should handle array inputs and falsy values", () => {
    expect(cn("foo", ["bar", "baz"], null, undefined, false)).toBe("foo bar baz");
  });
});
