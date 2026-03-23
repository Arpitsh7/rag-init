export function buildPrompts(context: string[], query: string) {
  return `
  Context:
  ${context.join("\n")}
  Question:
  ${query}
  Answer:
  `;
}
