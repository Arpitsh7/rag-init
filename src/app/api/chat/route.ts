import { retrieveData } from "@/lib/retrival";
// ❌ import { ingestDocs } from "@/lib/ingest";

export async function POST(req: Request) {
  const { message } = await req.json();

  if (!message) {
    return Response.json({ error: "Message is required" }, { status: 400 });
  }

  const relevantDocs = await retrieveData(message);

  console.log("Retrieved Docs:", relevantDocs);

  const context = relevantDocs?.join("\n") || "";

  const finalPrompt = `
You are a helpful AI assistant.
Answer ONLY using the provided context.
If the answer is not in the context, say "I don't know".

Context:
${context}

Question:
${message}

Answer:
`;

  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return Response.json({ error: "Missing API key" }, { status: 500 });
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content:
                "Answer only from the given context. If not found, say I don't know.",
            },
            {
              role: "user",
              content: finalPrompt,
            },
          ],
        }),
      },
    );

    const data = await response.json();

    const reply = data.choices?.[0]?.message?.content;

    return Response.json({ reply });
  } catch (error) {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
