import path from "path";
import { Candidate } from "../models/Candidate.js";
import { Job } from "../models/Job.js";
import { Workflow } from "../models/Workflow.js";
import { WorkflowLog } from "../models/WorkflowLog.js";
import { runEmbeddingAgent } from "../agents/embedding.agent.js";
import { runEmailAgent } from "../agents/email.agent.js";
import { runInterviewAgent } from "../agents/interview.agent.js";
import { runMatchingAgent } from "../agents/matching.agent.js";
import { runResumeParser } from "../agents/resumeParser.agent.js";
import { runShortlistingAgent } from "../agents/shortlisting.agent.js";
import { loadHiringSpec, loadSpec, loadWorkflowSpec } from "../utils/specLoader.js";

const agentMap = {
  resume_parser: runResumeParser,
  embedding_agent: runEmbeddingAgent,
  matching_agent: runMatchingAgent,
  shortlisting_agent: runShortlistingAgent,
  interview_agent: runInterviewAgent,
  email_agent: runEmailAgent
};

async function logStep(workflow, agentName, input, output, status, error = null) {
  await WorkflowLog.create({
    workflow_id: workflow._id,
    agent_name: agentName,
    input,
    output,
    status,
    error: error ? { message: error.message, stack: error.stack } : null
  });
}

async function markNode(workflow, name, patch) {
  workflow.nodes = workflow.nodes.map((node) => (node.name === name ? { ...node.toObject(), ...patch } : node));
  workflow.current_state = name;
  await workflow.save();
}

async function executeWithRetry(workflow, name, input, runner) {
  const retryPolicy = await loadSpec("system/retry-policy.json");
  let attempt = 0;

  while (attempt <= retryPolicy.max_retries) {
    try {
      await markNode(workflow, name, { status: "running", retries: attempt });
      const output = await runner(input);
      await logStep(workflow, name, input, output, "success");
      await markNode(workflow, name, { status: "success", error: undefined, retries: attempt });
      return output;
    } catch (error) {
      await logStep(workflow, name, input, {}, "failed", error);
      if (attempt >= retryPolicy.max_retries) {
        await markNode(workflow, name, { status: "failed", error: error.message, retries: attempt });
        workflow.status = "failed";
        await workflow.save();
        throw error;
      }
      attempt += 1;
    }
  }
}

export async function createWorkflowForCandidate(candidate) {
  const job = await Job.findById(candidate.job_id);
  const workflowSpec = await loadWorkflowSpec(job.workflow_spec_id);
  const workflow = await Workflow.create({
    candidate_id: candidate._id,
    job_id: job._id,
    status: "created",
    nodes: workflowSpec.workflow.map((name) => ({ name, status: "pending", retries: 0 }))
  });
  return runHiringWorkflow(workflow._id);
}

export async function runHiringWorkflow(workflowId) {
  const workflow = await Workflow.findById(workflowId);
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.status = 404;
    throw error;
  }

  const candidate = await Candidate.findById(workflow.candidate_id);
  const job = await Job.findById(workflow.job_id);
  const hiringSpec = await loadHiringSpec(job.hiring_spec_id);
  workflow.status = "running";
  await workflow.save();

  const resumePath = path.join("uploads", path.basename(candidate.resume_url));
  const parserOutput = await executeWithRetry(workflow, "resume_parser", { candidate, filePath: resumePath }, agentMap.resume_parser);
  const parsedResume = parserOutput.data;
  candidate.parsed_resume_json = parsedResume;
  await candidate.save();

  await executeWithRetry(workflow, "embedding_agent", { candidate, parsedResume }, agentMap.embedding_agent);

  const matchOutput = await executeWithRetry(
    workflow,
    "matching_agent",
    { parsedResume, hiringSpec },
    agentMap.matching_agent
  );
  candidate.match_score = matchOutput.data.match_score;
  await candidate.save();

  const shortlistOutput = await executeWithRetry(
    workflow,
    "shortlisting_agent",
    { matchScore: matchOutput.data.match_score },
    agentMap.shortlisting_agent
  );
  candidate.status = shortlistOutput.data.status;
  await candidate.save();

  await markNode(workflow, "human_approval", { status: "waiting_approval" });
  workflow.status = "waiting_approval";
  workflow.state = {
    parsed_resume: parsedResume,
    match: matchOutput.data,
    shortlist: shortlistOutput.data
  };
  await workflow.save();
  await logStep(workflow, "human_approval", { candidate_id: candidate._id }, { waiting: true }, "waiting_approval");

  return workflow;
}

export async function approveWorkflow(workflowId, approved) {
  const workflow = await Workflow.findById(workflowId);
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.status = 404;
    throw error;
  }

  const candidate = await Candidate.findById(workflow.candidate_id);
  const job = await Job.findById(workflow.job_id);
  const parsedResume = workflow.state.parsed_resume || candidate.parsed_resume_json || {};

  await markNode(workflow, "human_approval", { status: approved ? "success" : "failed" });
  candidate.status = approved ? "approved" : "rejected";
  await candidate.save();

  if (approved) {
    await executeWithRetry(workflow, "interview_agent", { candidate, job, parsedResume }, agentMap.interview_agent);
  } else {
    await markNode(workflow, "interview_agent", { status: "skipped" });
  }

  await executeWithRetry(workflow, "email_agent", { candidate, job, approved }, agentMap.email_agent);
  workflow.status = "completed";
  workflow.current_state = "workflow_completed";
  await workflow.save();
  return workflow;
}
