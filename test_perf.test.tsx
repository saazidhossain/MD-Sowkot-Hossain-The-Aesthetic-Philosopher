import React from "react";
import { render, cleanup } from "@testing-library/react";
import App from "./client/src/App.tsx";
import { describe, it } from "vitest";

describe("App Performance", () => {
  it("measures render time", () => {
    // Create an artificial state update scenario to trigger re-renders
    const { rerender } = render(<App />);
    const start = performance.now();
    for (let i = 0; i < 50; i++) {
      // Re-render to simulate updates/interactions that would trigger the hook
      rerender(<App />);
    }
    console.log(`Render time: ${(performance.now() - start).toFixed(2)}ms`);
    cleanup();
  });
});
