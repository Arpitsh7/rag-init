import { documents } from "./data";
import { Chromadb } from "./chroma";
import { spawnSync } from "child_process";
import path from "path";

export async function ingestDocs() {
  try {
    const collection = await Chromadb();

    console.log("🔄 Generating embeddings (batch)...");

    const scriptPath = path.join(process.cwd(), "src/lib/embed.py");

    // 🔥 Send ALL docs at once
    const result = spawnSync(
      "python",
      [scriptPath, JSON.stringify(documents)],
      {
        encoding: "utf-8",
      },
    );

    if (result.error) throw result.error;

    const output = result.stdout.trim();

    if (!output) {
      console.error(result.stderr);
      throw new Error("Empty embedding output");
    }

    const embeddings = JSON.parse(output);

    console.log("📦 Storing in Chroma...");

    await collection.add({
      ids: documents.map((_: string, i: number) => i.toString()),
      documents,
      embeddings,
    });

    console.log("✅ Documents stored in Chroma");
  } catch (error) {
    console.error("❌ Ingestion failed:", error);
  }
}
