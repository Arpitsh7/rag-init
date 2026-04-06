import { ingestDocs } from "./ingest";

async function main() {
  try {
    await ingestDocs();
    console.log("✅ Ingestion complete");
    process.exit(0);
  } catch (error) {
    console.error("❌ Ingestion failed:", error);
    process.exit(1);
  }
}

main();
