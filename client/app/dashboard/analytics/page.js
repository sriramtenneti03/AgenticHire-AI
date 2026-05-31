"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/Card";

export default function AnalyticsPage() {
  const [candidates, setCandidates] = useState([]);
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    api("/candidates").then(setCandidates).catch(() => {});
    api("/workflow").then(setWorkflows).catch(() => {});
  }, []);

  const stats = useMemo(() => {
    const shortlisted = candidates.filter((candidate) => ["shortlisted", "approved"].includes(candidate.status)).length;
    const completed = workflows.filter((workflow) => workflow.status === "completed").length;
    return {
      candidates: candidates.length,
      shortlistRate: candidates.length ? Math.round((shortlisted / candidates.length) * 100) : 0,
      completionRate: workflows.length ? Math.round((completed / workflows.length) * 100) : 0
    };
  }, [candidates, workflows]);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <div className="text-3xl font-semibold">{stats.candidates}</div>
          <div className="text-sm text-slate-600">Candidate volume</div>
        </Card>
        <Card>
          <div className="text-3xl font-semibold">{stats.shortlistRate}%</div>
          <div className="text-sm text-slate-600">Shortlist rate</div>
        </Card>
        <Card>
          <div className="text-3xl font-semibold">{stats.completionRate}%</div>
          <div className="text-sm text-slate-600">Workflow completion</div>
        </Card>
      </div>
    </div>
  );
}
