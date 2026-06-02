import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider, useTheme } from "./ThemeContext";
import { describe, it, expect, beforeEach, vi, afterEach } from "vitest";

// A dummy component to consume the theme context
function ThemeConsumer() {
  const { theme, toggleTheme, switchable } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <span data-testid="switchable-value">{String(switchable)}</span>
      {switchable && (
        <button data-testid="toggle-button" onClick={toggleTheme}>
          Toggle
        </button>
      )}
    </div>
  );
}

describe("ThemeProvider", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    // Clear document root classes
    document.documentElement.className = "";
  });

  it("provides the default light theme when not switchable", () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");
    expect(screen.getByTestId("switchable-value")).toHaveTextContent("false");
    expect(screen.queryByTestId("toggle-button")).not.toBeInTheDocument();

    // Test document root class
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("provides the specified default theme when not switchable", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(screen.getByTestId("switchable-value")).toHaveTextContent("false");

    // Test document root class
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("prioritizes localStorage over defaultTheme when switchable", () => {
    localStorage.setItem("theme", "dark");
    render(
      <ThemeProvider switchable defaultTheme="light">
        <ThemeConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("falls back to defaultTheme if localStorage is empty when switchable", () => {
    render(
      <ThemeProvider switchable defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("toggles the theme when switchable", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider switchable defaultTheme="light">
        <ThemeConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");

    await user.click(screen.getByTestId("toggle-button"));

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");

    await user.click(screen.getByTestId("toggle-button"));

    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("throws an error when useTheme is used outside of ThemeProvider", () => {
    // Suppress console.error for this expected error test
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => render(<ThemeConsumer />)).toThrow(
      "useTheme must be used within ThemeProvider"
    );

    consoleError.mockRestore();
  });
});
