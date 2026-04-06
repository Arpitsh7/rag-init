import { documents } from "./data";
import { Chromadb } from "./chroma";
import { spawnSync } from "child_process";
import path from "path";

export async function ingestDocs() {
  const collection = await Chromadb();

  const scriptPath = path.join(process.cwd(), "src/lib/embed.py");
  const result = spawnSync("python", [scriptPath, JSON.stringify(documents)], {
    encoding: "utf-8",
  });

  if (result.error) throw result.error;

  const output = result.stdout.trim();
  if (!output) {
    throw new Error(`Empty embedding output. STDERR: ${result.stderr}`);
  }

  const embeddings = JSON.parse(output);

  await collection.upsert({
    ids: documents.map((_: string, i: number) => i.toString()),
    documents,
    embeddings,
  });

  const count = await collection.count();
  console.log("✅ Ingested count:", count);
}
