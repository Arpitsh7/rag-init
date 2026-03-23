import { ChromaClient } from "chromadb";

const client = new ChromaClient();

export async function Chromadb() {
  return await client.getOrCreateCollection({
    name: "rag_docs",
  });
}
