import { Router } from "express";
import { create, detail, list, update } from "../controllers/job.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createJobSchema, updateJobSchema } from "../validators/job.validator.js";

const router = Router();

router.get("/", list);
router.get("/:id", detail);
router.post("/", requireAuth, requireRole("recruiter"), validate(createJobSchema), create);
router.put("/:id", requireAuth, requireRole("recruiter"), validate(updateJobSchema), update);

export default router;
