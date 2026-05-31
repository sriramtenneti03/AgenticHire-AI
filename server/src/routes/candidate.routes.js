import { Router } from "express";
import { detail, list, upload } from "../controllers/candidate.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { resumeUpload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { uploadCandidateSchema } from "../validators/candidate.validator.js";

const router = Router();

router.post("/upload", resumeUpload.single("resume"), validate(uploadCandidateSchema), upload);
router.get("/", requireAuth, requireRole("recruiter"), list);
router.get("/:id", requireAuth, requireRole("recruiter"), detail);

export default router;
