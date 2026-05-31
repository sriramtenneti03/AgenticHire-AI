import fs from "fs/promises";

const knownSkills = [
  "React",
  "JavaScript",
  "CSS",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript"
];

export async function runResumeParser({ candidate, filePath }) {
  const raw = await fs.readFile(filePath);
  const text = raw.toString("utf8");
  const searchable = `${candidate.name} ${candidate.email} ${text}`.toLowerCase();
  const skills = knownSkills.filter((skill) => searchable.includes(skill.toLowerCase()));
  const experienceMatch = searchable.match(/(\d+)\+?\s*(years|yrs)/);

  return {
    success: true,
    data: {
      name: candidate.name,
      email: candidate.email,
      skills,
      experience: experienceMatch ? Number(experienceMatch[1]) : 0,
      education: searchable.includes("b.tech") || searchable.includes("btech") ? "B.Tech" : "Unknown",
      projects: []
    }
  };
}
