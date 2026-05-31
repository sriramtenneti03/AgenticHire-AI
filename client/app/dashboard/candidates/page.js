"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/Card";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api("/candidates").then(setCandidates).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Candidates</h1>
      <div className="mt-6 grid gap-4">
        {candidates.map((candidate) => (
          <Card key={candidate._id}>
            <div className="grid gap-2 md:grid-cols-5">
              <div className="font-medium">{candidate.name}</div>
              <div className="text-sm text-slate-600">{candidate.email}</div>
              <div className="text-sm">{candidate.job_id?.title || "Job"}</div>
              <div className="text-sm">Score: {candidate.match_score}</div>
              <div className="text-sm capitalize">{candidate.status}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
