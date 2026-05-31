"use client";

import { useEffect, useState } from "react";
import { Check, RefreshCcw, X } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WorkflowGraph } from "@/components/WorkflowGraph";

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState([]);

  async function load() {
    const data = await api("/workflow");
    setWorkflows(data);
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function approve(workflowId, approved) {
    await api("/workflow/approve", {
      method: "POST",
      body: JSON.stringify({ workflow_id: workflowId, approved })
    });
    await load();
  }

  async function retry(workflowId) {
    await api("/workflow/retry", {
      method: "POST",
      body: JSON.stringify({ workflow_id: workflowId })
    });
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Workflows</h1>
      <div className="mt-6 grid gap-5">
        {workflows.map((workflow) => (
          <Card key={workflow._id}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold">{workflow.candidate_id?.name || "Candidate"}</h2>
                <p className="text-sm text-slate-600">
                  {workflow.job_id?.title || "Job"} · {workflow.status}
                </p>
              </div>
              <div className="flex gap-2">
                {workflow.status === "waiting_approval" && (
                  <>
                    <Button onClick={() => approve(workflow._id, true)}>
                      <Check size={16} /> Approve
                    </Button>
                    <Button variant="danger" onClick={() => approve(workflow._id, false)}>
                      <X size={16} /> Reject
                    </Button>
                  </>
                )}
                {workflow.status === "failed" && (
                  <Button variant="secondary" onClick={() => retry(workflow._id)}>
                    <RefreshCcw size={16} /> Retry
                  </Button>
                )}
              </div>
            </div>
            <WorkflowGraph nodes={workflow.nodes || []} />
          </Card>
        ))}
      </div>
    </div>
  );
}
