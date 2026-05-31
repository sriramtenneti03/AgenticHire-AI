import * as authService from "../services/auth.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { created, ok } from "../utils/apiResponse.js";

export const signup = asyncHandler(async (req, res) => {
  created(res, await authService.signup(req.body));
});

export const login = asyncHandler(async (req, res) => {
  ok(res, await authService.login(req.body));
});

export const me = asyncHandler(async (req, res) => {
  ok(res, { user: req.user });
});
