import OpenAI from "openai";

const openai = new OpenAI({
  apikey: process.env.OpenAI_API_KEY,
});

export async function getEmbedding(text: string) {
  const res = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return res.data[0].embedding;
}
