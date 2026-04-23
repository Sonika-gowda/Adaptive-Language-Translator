import OpenAI from "openai";

class OpenAIStrategy {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async translate(text, targetLanguage) {
    try {
      const response = await this.client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a translation assistant.",
          },
          {
            role: "user",
            content: `Translate this text to ${targetLanguage}: ${text}`,
          },
        ],
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
  console.error("FULL ERROR:", error);
  throw new Error(error.message || "OpenAI translation failed");
}
  }
}

export default OpenAIStrategy;