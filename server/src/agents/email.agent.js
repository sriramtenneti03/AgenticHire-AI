import { loadSpec } from "../utils/specLoader.js";

function render(template, values) {
  return template.replaceAll("{{candidateName}}", values.candidateName).replaceAll("{{jobTitle}}", values.jobTitle);
}

export async function runEmailAgent({ candidate, job, approved }) {
  const templates = await loadSpec("email/templates.json");
  const template = approved ? templates.interview : templates.rejection;
  return {
    success: true,
    data: {
      to: candidate.email,
      subject: render(template.subject, { candidateName: candidate.name, jobTitle: job.title }),
      body: render(template.body, { candidateName: candidate.name, jobTitle: job.title }),
      sent: Boolean(process.env.RESEND_API_KEY),
      provider: "resend"
    }
  };
}
