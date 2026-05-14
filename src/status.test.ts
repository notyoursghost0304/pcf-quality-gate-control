import { createQualityGateViewModel } from "./status";

const cases: Array<{ score: number; state: string; normalized?: number }> = [
  { score: 20, state: "blocked" },
  { score: 60, state: "review" },
  { score: 85, state: "passed" },
  { score: 140, state: "passed", normalized: 100 }
];

for (const testCase of cases) {
  const model = createQualityGateViewModel(testCase.score);
  if (model.state !== testCase.state) {
    throw new Error(`Expected ${testCase.score} to be ${testCase.state}, got ${model.state}`);
  }

  if (testCase.normalized !== undefined && model.score !== testCase.normalized) {
    throw new Error(`Expected normalized score ${testCase.normalized}, got ${model.score}`);
  }
}

console.log("PASS quality gate view model tests");
