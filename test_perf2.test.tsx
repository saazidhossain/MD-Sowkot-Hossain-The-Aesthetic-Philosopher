import React, { useState } from "react";
import { render, cleanup, screen, fireEvent } from "@testing-library/react";
import App from "./client/src/App.tsx";
import { describe, it } from "vitest";

describe("App Performance", () => {
  it("measures intersection observer creation overhead", () => {
    // Keep track of observer creations
    let observerCount = 0;
    const OriginalObserver = window.IntersectionObserver;

    class MockObserver {
      constructor() {
        observerCount++;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }

    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      configurable: true,
      value: MockObserver,
    });

    const { rerender } = render(<App />);
    const start = performance.now();
    for (let i = 0; i < 50; i++) {
      rerender(<App />);
    }
    console.log(`Render time: ${(performance.now() - start).toFixed(2)}ms`);
    console.log(`Observers created: ${observerCount}`);

    // Restore
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      configurable: true,
      value: OriginalObserver,
    });

    cleanup();
  });
});
