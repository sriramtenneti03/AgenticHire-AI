"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, GitBranch, Users } from "lucide-react";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const [jobs, setJobs] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api("/jobs").then(setJobs).catch(() => {});
    api("/workflow").then(setWorkflows).catch(() => {});
    api("/candidates").then(setCandidates).catch(() => {});
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Recruiter dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Jobs, candidates, workflows, approvals, and execution health.</p>
        </div>
        <Link href="/dashboard/jobs/create">
          <Button>Create job</Button>
        </Link>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <Briefcase className="text-teal-700" />
          <div className="mt-4 text-3xl font-semibold">{jobs.length}</div>
          <div className="text-sm text-slate-600">Open jobs</div>
        </Card>
        <Card>
          <Users className="text-teal-700" />
          <div className="mt-4 text-3xl font-semibold">{candidates.length}</div>
          <div className="text-sm text-slate-600">Candidates</div>
        </Card>
        <Card>
          <GitBranch className="text-teal-700" />
          <div className="mt-4 text-3xl font-semibold">{workflows.length}</div>
          <div className="text-sm text-slate-600">Workflows</div>
        </Card>
      </div>
    </div>
  );
}
