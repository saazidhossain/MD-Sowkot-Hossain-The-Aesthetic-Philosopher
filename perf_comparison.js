import { execSync } from "child_process";

function runBenchmark(isOptimized) {
  let total = 0;
  for (let i = 0; i < 5; i++) {
    const output = execSync("npx vitest run test_perf.test.tsx", {
      encoding: "utf-8",
    });
    const match = output.match(/Render time: ([\d.]+)ms/);
    if (match) {
      total += parseFloat(match[1]);
    }
  }
  return total / 5;
}

execSync("git checkout client/src/App.tsx");
console.log("Running baseline benchmark...");
const baseline = runBenchmark(false);

execSync("patch client/src/App.tsx patch.diff");
console.log("Running optimized benchmark...");
const optimized = runBenchmark(true);

console.log(`Baseline average: ${baseline.toFixed(2)}ms`);
console.log(`Optimized average: ${optimized.toFixed(2)}ms`);
const diff = baseline - optimized;
const percent = (diff / baseline) * 100;
console.log(`Improvement: ${diff.toFixed(2)}ms (${percent.toFixed(2)}%)`);
