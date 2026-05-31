import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema(
  {
    candidate_id: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
    job_id: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    current_state: { type: String, default: "created" },
    status: { type: String, enum: ["created", "running", "waiting_approval", "completed", "failed"], default: "created" },
    state: { type: Object, default: {} },
    nodes: [
      {
        name: String,
        status: { type: String, default: "pending" },
        retries: { type: Number, default: 0 },
        error: String
      }
    ]
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

export const Workflow = mongoose.model("Workflow", workflowSchema);
