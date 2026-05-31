import { loadSpec } from "../utils/specLoader.js";

export async function runInterviewAgent({ candidate, job, parsedResume }) {
  const spec = await loadSpec("prompts/interview.json");
  const skills = parsedResume.skills?.length ? parsedResume.skills : job.required_skills;
  const questions = skills.slice(0, spec.question_count).map((skill) => `Explain a production challenge you solved with ${skill}.`);

  return {
    success: true,
    data: {
      candidate: candidate.name,
      questions,
      coding_tasks: [`Build a small ${job.title} feature using ${skills[0] || "the required stack"}.`],
      rubric: spec.rubric_dimensions
    }
  };
}
