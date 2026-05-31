import { Workflow } from "../models/Workflow.js";
import { WorkflowLog } from "../models/WorkflowLog.js";
import { approveWorkflow, runHiringWorkflow } from "../workflows/hiring.workflow.js";

export async function startWorkflow(candidateId) {
  const existing = await Workflow.findOne({ candidate_id: candidateId }).sort({ created_at: -1 });
  if (!existing) {
    const error = new Error("Workflow not found for candidate");
    error.status = 404;
    throw error;
  }
  return runHiringWorkflow(existing._id);
}

export async function retryWorkflow(workflowId) {
  return runHiringWorkflow(workflowId);
}

export async function approveWorkflowByRecruiter(workflowId, approved) {
  return approveWorkflow(workflowId, approved);
}

export async function getWorkflow(id) {
  const workflow = await Workflow.findById(id).populate("candidate_id").populate("job_id");
  if (!workflow) {
    const error = new Error("Workflow not found");
    error.status = 404;
    throw error;
  }
  const logs = await WorkflowLog.find({ workflow_id: workflow._id }).sort({ created_at: 1 });
  return { workflow, logs };
}

export async function listWorkflows() {
  return Workflow.find().populate("candidate_id").populate("job_id").sort({ created_at: -1 });
}
