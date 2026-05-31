"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Plus } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api("/jobs").then(setJobs).catch(() => {});
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Jobs</h1>
        <Link href="/dashboard/jobs/create">
          <Button>
            <Plus size={16} /> Create
          </Button>
        </Link>
      </div>
      <div className="mt-6 grid gap-4">
        {jobs.map((job) => (
          <Card key={job._id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{job.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{job.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.required_skills?.map((skill) => (
                    <span key={skill} className="rounded-md bg-slate-100 px-2 py-1 text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <Link href={`/jobs/${job._id}/apply`} className="inline-flex items-center gap-2 text-sm text-teal-700">
                Public apply <ExternalLink size={14} />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
