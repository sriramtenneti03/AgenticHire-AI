"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function CreateJobPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      await api("/jobs", {
        method: "POST",
        body: JSON.stringify({
          title: form.get("title"),
          description: form.get("description"),
          required_skills: splitList(form.get("required_skills") || ""),
          preferred_skills: splitList(form.get("preferred_skills") || ""),
          min_experience: Number(form.get("min_experience") || 0),
          hiring_spec_id: form.get("hiring_spec_id"),
          workflow_spec_id: form.get("workflow_spec_id")
        })
      });
      router.push("/dashboard/jobs");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Create job</h1>
      <Card className="mt-6">
        <form onSubmit={onSubmit} className="grid gap-4">
          <input name="title" placeholder="Job title" required />
          <textarea name="description" placeholder="Job description" rows={5} required />
          <input name="required_skills" placeholder="Required skills, comma separated" />
          <input name="preferred_skills" placeholder="Preferred skills, comma separated" />
          <input name="min_experience" type="number" min="0" placeholder="Minimum experience" />
          <div className="grid gap-4 md:grid-cols-2">
            <input name="hiring_spec_id" defaultValue="frontend-developer" />
            <input name="workflow_spec_id" defaultValue="default-hiring-workflow" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" className="w-fit">
            <Save size={16} /> Save job
          </Button>
        </form>
      </Card>
    </div>
  );
}
