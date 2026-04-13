import axios from "axios";
import { TranslationStrategy } from "./TranslationStrategy.js";

export class LibreTranslateStrategy extends TranslationStrategy {
  constructor(baseUrl = "https://libretranslate.com", apiKey = "") {
    super();
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  async translate(text, targetLanguage) {
    try {
      const response = await axios.post(`${this.baseUrl}/translate`, {
        q: text,
        source: "auto",
        target: targetLanguage,
        format: "text",
        api_key: this.apiKey || undefined
      });

      const translated = response.data?.translatedText;
      if (!translated) {
        throw new Error("LibreTranslate translation failed: empty response");
      }

      return translated;
    } catch (error) {
      const providerMessage =
        error.response?.data?.error || error.response?.data?.message || error.message;
      throw new Error(`LibreTranslate translation failed: ${providerMessage}`);
    }
  }
}
