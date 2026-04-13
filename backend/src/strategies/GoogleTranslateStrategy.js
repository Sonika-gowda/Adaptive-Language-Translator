import axios from "axios";
import { TranslationStrategy } from "./TranslationStrategy.js";

export class GoogleTranslateStrategy extends TranslationStrategy {
  constructor(apiKey) {
    super();
    this.apiKey = apiKey;
  }

  async translate(text, targetLanguage) {
    if (!this.apiKey || this.apiKey === "your_google_api_key") {
      throw new Error(
        "Google strategy requires a valid GOOGLE_TRANSLATE_API_KEY. Use mock strategy or configure your key."
      );
    }

    try {
      const url = "https://translation.googleapis.com/language/translate/v2";
      const response = await axios.post(url, null, {
        params: {
          q: text,
          target: targetLanguage,
          key: this.apiKey
        }
      });

      const translated = response.data?.data?.translations?.[0]?.translatedText;
      if (!translated) {
        throw new Error("Google translation failed: empty response");
      }

      return translated;
    } catch (error) {
      const providerMessage =
        error.response?.data?.error?.message || error.message;
      throw new Error(`Google translation failed: ${providerMessage}`);
    }
  }
}
