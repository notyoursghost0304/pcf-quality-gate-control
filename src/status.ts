export type QualityGateState = "blocked" | "review" | "passed";

export interface QualityGateViewModel {
  label: string;
  score: number;
  state: QualityGateState;
  message: string;
}

export function createQualityGateViewModel(score: number, label = "Automation Quality"): QualityGateViewModel {
  const normalized = Math.max(0, Math.min(100, Math.round(score)));
  const state: QualityGateState = normalized >= 85 ? "passed" : normalized >= 60 ? "review" : "blocked";
  const message = state === "passed"
    ? "Ready for release"
    : state === "review"
      ? "Needs review before release"
      : "Blocked by quality gate";

  return {
    label,
    score: normalized,
    state,
    message
  };
}
