import { Chromadb } from "./chroma";
import { spawnSync } from "child_process";
import path from "path";

export async function retrieveData(query: string): Promise<string[]> {
  try {
    const collection = await Chromadb();

    // 🔥 get embedding using python
    const scriptPath = path.join(process.cwd(), "src/lib/embed.py");

    const result = spawnSync("python", [scriptPath, JSON.stringify([query])], {
      encoding: "utf-8",
    });

    if (result.error) throw result.error;

    const output = result.stdout.trim();

    if (!output) {
      console.error("STDERR:", result.stderr);
      throw new Error("Empty embedding output");
    }

    const embedding = JSON.parse(output)[0]; // single query

    const results = await collection.query({
      queryEmbeddings: [embedding],
      nResults: 3,
    });

    return results.documents?.[0] || [];
  } catch (error) {
    console.error("Error retrieving data:", error);
    return [];
  }
}
