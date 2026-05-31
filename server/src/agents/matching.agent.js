import { retrieveHiringContext } from "../rag/qdrant.service.js";

export async function runMatchingAgent({ parsedResume, hiringSpec }) {
  const requiredSkills = hiringSpec.required_skills || [];
  const preferredSkills = hiringSpec.preferred_skills || [];
  const candidateSkills = new Set((parsedResume.skills || []).map((skill) => skill.toLowerCase()));
  const requiredMatches = requiredSkills.filter((skill) => candidateSkills.has(skill.toLowerCase()));
  const preferredMatches = preferredSkills.filter((skill) => candidateSkills.has(skill.toLowerCase()));
  const requiredScore = requiredSkills.length ? (requiredMatches.length / requiredSkills.length) * 70 : 70;
  const preferredScore = preferredSkills.length ? (preferredMatches.length / preferredSkills.length) * 20 : 20;
  const experienceScore = parsedResume.experience > 0 ? 10 : 0;
  const matchScore = Math.min(100, Math.round(requiredScore + preferredScore + experienceScore));
  const ragContext = await retrieveHiringContext(parsedResume);

  return {
    success: true,
    data: {
      match_score: matchScore,
      missing_skills: requiredSkills.filter((skill) => !candidateSkills.has(skill.toLowerCase())),
      recommendation: matchScore >= hiringSpec.minimum_score ? "Shortlist" : "Review",
      rag_context: ragContext
    }
  };
}
