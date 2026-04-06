import { retrieveData } from "@/lib/retrival";
import { buildPrompt } from "@/lib/prompt";
import { Chromadb } from "@/lib/chroma";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  const { message } = await req.json();

  console.log("📨 Chat request:", message);

  if (!message) {
    return Response.json({ error: "Message is required" }, { status: 400 });
  }

  try {
    // Step 1: Check collection
    console.log("Step 1: Checking Chroma collection...");
    const collection = await Chromadb();
    const collectionCount = await collection.count();
    console.log(`✅ Collection has ${collectionCount} documents`);

    if (collectionCount === 0) {
      return Response.json({
        reply: "❌ No documents in Chroma. Run: npx tsx src/lib/runIngest.ts",
      });
    }

    // Step 2: Retrieve relevant docs
    console.log("Step 2: Retrieving relevant documents...");
    const relevantDocs = await retrieveData(message);
    console.log(`✅ Retrieved ${relevantDocs?.length || 0} documents`);
    console.log("Documents:", relevantDocs);

    if (!relevantDocs || relevantDocs.length === 0) {
      return Response.json({
        reply: "I couldn't find relevant documents for your query.",
      });
    }

    // Step 3: Build prompt
    console.log("Step 3: Building prompt...");
    const finalPrompt = buildPrompt(relevantDocs, message);
    console.log("Prompt created successfully");

    // Step 4: Call Groq
    console.log("Step 4: Calling Groq API...");
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: finalPrompt,
        },
      ],
    });
    console.log("✅ Groq response received");

    const reply = completion.choices[0]?.message?.content || "";
    console.log("✅ Reply generated:", reply.substring(0, 100));

    return Response.json({ reply });
  } catch (error) {
    console.error("❌ Chat error:", error);
    return Response.json({
      error: "Internal server error",
      details: error instanceof Error ? error.message : String(error),
    });
  }
}
