import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import App from "./client/src/App.tsx";

const start = Date.now();
for (let i = 0; i < 100; i++) {
  renderToStaticMarkup(<App />);
}
console.log(`Render time: ${Date.now() - start}ms`);
