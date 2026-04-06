import { ChromaClient } from "chromadb";
import { spawnSync } from "child_process";
import path from "path";

let client: ChromaClient | null = null;

function getEmbeddings(texts: string[]): number[][] {
  const scriptPath = path.join(process.cwd(), "src/lib/embed.py");

  const result = spawnSync("python", [scriptPath, JSON.stringify(texts)], {
    encoding: "utf-8",
  });

  if (result.error) throw result.error;

  const output = result.stdout.trim();
  if (!output) {
    throw new Error(`Empty embedding output. STDERR: ${result.stderr}`);
  }

  return JSON.parse(output) as number[][];
}

export async function Chromadb() {
  if (!client) {
    client = new ChromaClient({
      host: "127.0.0.1",
      port: 8000,
      ssl: false,
    });
  }

  const embeddingFunction = {
    generate: async (texts: string[]) => getEmbeddings(texts),
  };

  const collection = await client.getOrCreateCollection({
    name: "docs",
    embeddingFunction,
  });

  return collection;
}
