import { storeResumeEmbedding } from "../rag/qdrant.service.js";

export async function runEmbeddingAgent({ candidate, parsedResume }) {
  const storage = await storeResumeEmbedding(candidate, parsedResume);
  return {
    success: true,
    data: storage
  };
}
