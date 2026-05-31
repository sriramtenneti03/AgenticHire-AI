import * as candidateService from "../services/candidate.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ok } from "../utils/apiResponse.js";

export const upload = asyncHandler(async (req, res) => {
  ok(res, await candidateService.uploadCandidate(req.body, req.file), 201);
});

export const list = asyncHandler(async (_req, res) => {
  ok(res, await candidateService.listCandidates());
});

export const detail = asyncHandler(async (req, res) => {
  ok(res, await candidateService.getCandidate(req.params.id));
});
