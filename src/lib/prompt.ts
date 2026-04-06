export function buildPrompt(context: string[], query: string) {
  return `
You are a helpful AI assistant.
Answer ONLY using the provided context.
If the answer is not clearly in the context, say "I don't know".

Context:
${context.join("\n")}

Question:
${query}

Answer:
`;
}
