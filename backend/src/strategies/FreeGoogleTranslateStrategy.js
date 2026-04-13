import axios from "axios";
import { TranslationStrategy } from "./TranslationStrategy.js";

export class FreeGoogleTranslateStrategy extends TranslationStrategy {
  async translate(text, targetLanguage) {
    try {
      const response = await axios.get(
        "https://translate.googleapis.com/translate_a/single",
        {
          params: {
            client: "gtx",
            sl: "auto",
            tl: targetLanguage,
            dt: "t",
            q: text
          },
          headers: {
            "User-Agent": "Mozilla/5.0",
            Accept: "application/json"
          }
        }
      );

      const translated = response.data?.[0]
        ?.map((segment) => segment?.[0] || "")
        .join("")
        .trim();

      if (!translated) {
        throw new Error("Free Google translation returned empty response");
      }

      return translated;
    } catch (error) {
      const message = error.response?.data?.error || error.message;
      throw new Error(`Free Google translation failed: ${message}`);
    }
  }
}
