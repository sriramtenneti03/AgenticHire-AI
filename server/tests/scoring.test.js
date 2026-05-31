import { runMatchingAgent } from "../src/agents/matching.agent.js";
import { runShortlistingAgent } from "../src/agents/shortlisting.agent.js";

test("matching agent scores skills against hiring spec", async () => {
  const result = await runMatchingAgent({
    parsedResume: { skills: ["React", "JavaScript", "CSS", "Next.js"], experience: 2 },
    hiringSpec: {
      required_skills: ["React", "JavaScript", "CSS"],
      preferred_skills: ["Next.js", "Tailwind CSS"],
      minimum_score: 75
    }
  });

  expect(result.success).toBe(true);
  expect(result.data.match_score).toBeGreaterThanOrEqual(80);
});

test("shortlisting agent reads decision thresholds from specs", async () => {
  const result = await runShortlistingAgent({ matchScore: 81 });
  expect(result.data.status).toBe("shortlisted");
});
