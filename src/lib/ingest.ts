import { documents } from "@/data/documents";
import { Chromadb } from "@/lib/chromadb";
import { getEmbedding } from "@/lib/getEmbedding";

export async function ingestDocs() {
  const collection = await Chromadb();

  const embeddings = [];
  for (const docs of documents) {
    embeddings.push(await getEmbedding(doc));
  }
  await collection.add({
    ids: documents.map((_, i) => i.toString()),
    documents,
    embeddings,
  });
  console.log("documents stored in chroma");
}
