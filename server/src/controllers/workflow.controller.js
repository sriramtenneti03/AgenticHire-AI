import * as workflowService from "../services/workflow.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const start = asyncHandler(async (req, res) => {
  ok(res, await workflowService.startWorkflow(req.body.candidate_id));
});

export const retry = asyncHandler(async (req, res) => {
  ok(res, await workflowService.retryWorkflow(req.body.workflow_id));
});

export const approve = asyncHandler(async (req, res) => {
  ok(res, await workflowService.approveWorkflowByRecruiter(req.body.workflow_id, req.body.approved));
});

export const detail = asyncHandler(async (req, res) => {
  ok(res, await workflowService.getWorkflow(req.params.id));
});

export const list = asyncHandler(async (_req, res) => {
  ok(res, await workflowService.listWorkflows());
});
