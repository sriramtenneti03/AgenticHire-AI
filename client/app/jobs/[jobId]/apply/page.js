"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Upload } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function ApplyPage() {
  const { jobId } = useParams();
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    form.set("job_id", jobId);
    try {
      const data = await api("/candidates/upload", {
        method: "POST",
        body: form
      });
      setResult(data);
      event.currentTarget.reset();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Card>
        <h1 className="text-2xl font-semibold">Apply for this role</h1>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <input name="name" placeholder="Full name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="phone" placeholder="Phone" />
          <input name="resume" type="file" accept="application/pdf" required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          {result && (
            <p className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
              Application received. Workflow status: {result.workflow.status}
            </p>
          )}
          <Button type="submit" className="w-fit">
            <Upload size={16} /> Submit application
          </Button>
        </form>
      </Card>
    </main>
  );
}
