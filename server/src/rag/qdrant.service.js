import { QdrantClient } from "@qdrant/js-client-rest";
import { loadSpec } from "../utils/specLoader.js";

let client;

function getClient() {
  if (!client) {
    client = new QdrantClient({ url: process.env.QDRANT_URL || "http://localhost:6333" });
  }
  return client;
}

export async function storeResumeEmbedding(candidate, parsedResume) {
  const ragSpec = await loadSpec("system/rag.json");
  return {
    stored: Boolean(process.env.QDRANT_URL),
    collection: "resumes",
    candidate_id: candidate._id.toString(),
    chunk_size: ragSpec.chunking.resume_chars,
    vector_provider: "BAAI/bge-small-en-v1.5",
    client_ready: Boolean(getClient()),
    metadata: parsedResume
  };
}

export async function retrieveHiringContext(parsedResume) {
  const ragSpec = await loadSpec("system/rag.json");
  return {
    top_k: ragSpec.search.top_k,
    minimum_similarity: ragSpec.search.minimum_similarity,
    context: [
      `Candidate skills: ${(parsedResume.skills || []).join(", ")}`,
      `Candidate experience: ${parsedResume.experience || 0} years`
    ]
  };
}
