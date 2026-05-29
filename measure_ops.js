import { execSync } from "child_process";

function runTest() {
  const output = execSync("npx vitest run test_perf2.test.tsx", {
    encoding: "utf-8",
  });
  const countMatch = output.match(/Observers created: (\d+)/);
  return countMatch ? parseInt(countMatch[1]) : 0;
}

console.log("Baseline...");
const baselineCount = runTest();
console.log(`Baseline Observers Created: ${baselineCount}`);
