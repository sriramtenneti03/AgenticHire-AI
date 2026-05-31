import * as jobService from "../services/job.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export const create = asyncHandler(async (req, res) => {
  created(res, await jobService.createJob(req.body, req.user._id));
});

export const list = asyncHandler(async (_req, res) => {
  ok(res, await jobService.listJobs());
});

export const detail = asyncHandler(async (req, res) => {
  ok(res, await jobService.getJob(req.params.id));
});

export const update = asyncHandler(async (req, res) => {
  ok(res, await jobService.updateJob(req.params.id, req.body));
});
