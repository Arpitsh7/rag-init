import { getEmbedding } from "@/lib/embeddings";
import { Chromadb } from "@/lib/chroma";

export async function retrieveData(query: string) {
  const collection = await getCollection();
  const queryEmbedding = await getEmbeddings(query);
  const results = await collection.query({
    queryEmbedding: [queryEmbedding],
    nResults: 3,
  });
  return results.documents[0];
}
