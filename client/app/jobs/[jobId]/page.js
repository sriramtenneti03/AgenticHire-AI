"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Send } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function PublicJobPage() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api(`/jobs/${jobId}`).then(setJob).catch(() => {});
  }, [jobId]);

  if (!job) return <main className="mx-auto max-w-3xl px-4 py-10">Loading...</main>;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Card>
        <h1 className="text-3xl font-semibold">{job.title}</h1>
        <p className="mt-4 text-slate-700">{job.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {job.required_skills?.map((skill) => (
            <span key={skill} className="rounded-md bg-slate-100 px-2 py-1 text-sm">
              {skill}
            </span>
          ))}
        </div>
        <Link href={`/jobs/${job._id}/apply`} className="mt-6 inline-block">
          <Button>
            <Send size={16} /> Apply
          </Button>
        </Link>
      </Card>
    </main>
  );
}
