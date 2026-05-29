#!/bin/bash
git checkout client/src/App.tsx
echo "Running baseline benchmark..."
total=0
for i in {1..5}; do
  result=$(npx vitest run test_perf.test.tsx | grep "Render time:" | awk '{print $3}' | sed 's/ms//')
  total=$(echo "$total + $result" | bc)
done
baseline=$(echo "scale=2; $total / 5" | bc)

patch client/src/App.tsx patch.diff
echo "Running optimized benchmark..."
total=0
for i in {1..5}; do
  result=$(npx vitest run test_perf.test.tsx | grep "Render time:" | awk '{print $3}' | sed 's/ms//')
  total=$(echo "$total + $result" | bc)
done
optimized=$(echo "scale=2; $total / 5" | bc)

echo "Baseline average: ${baseline}ms"
echo "Optimized average: ${optimized}ms"
diff=$(echo "$baseline - $optimized" | bc)
percent=$(echo "scale=2; ($diff / $baseline) * 100" | bc)
echo "Improvement: ${diff}ms (${percent}%)"
