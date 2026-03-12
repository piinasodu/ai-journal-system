import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Analyze journal entry using Groq LLM
 */
export async function analyzeJournal(text) {
  try {
    const chatCompletion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `
You are an emotion analysis assistant.

Analyze the journal entry and return ONLY valid JSON in this format:

{
 "emotion": "string",
 "keywords": ["keyword1","keyword2"],
 "summary": "short summary"
}
`,
        },
        {
          role: "user",
          content: text,
        },
      ],
      temperature: 0.3,
    });

    const content = chatCompletion.choices[0]?.message?.content;

    // convert string JSON → object
    return JSON.parse(content);
  } catch (error) {
    console.error("Groq LLM Error:", error);
    throw new Error("Failed to analyze journal entry");
  }
}