import { loadSpec } from "../utils/specLoader.js";

export async function runShortlistingAgent({ matchScore }) {
  const spec = await loadSpec("evaluation/shortlisting.json");
  const decision = spec.decisions.find((item) => {
    const aboveMin = item.min_score === undefined || matchScore >= item.min_score;
    const belowMax = item.max_score === undefined || matchScore <= item.max_score;
    return aboveMin && belowMax;
  });

  return {
    success: true,
    data: {
      match_score: matchScore,
      status: decision?.status || "hold",
      recommendation: decision?.recommendation || "Hold"
    }
  };
}
