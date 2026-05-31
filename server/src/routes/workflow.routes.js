import { Router } from "express";
import { approve, detail, list, retry, start } from "../controllers/workflow.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { approveWorkflowSchema, retryWorkflowSchema, startWorkflowSchema } from "../validators/workflow.validator.js";

const router = Router();

router.use(requireAuth, requireRole("recruiter"));
router.get("/", list);
router.post("/start", validate(startWorkflowSchema), start);
router.post("/retry", validate(retryWorkflowSchema), retry);
router.post("/approve", validate(approveWorkflowSchema), approve);
router.get("/:id", detail);

export default router;
