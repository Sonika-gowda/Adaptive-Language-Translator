import { TranslationStrategy } from "./TranslationStrategy.js";

export class MockTranslateStrategy extends TranslationStrategy {
  async translate(text, targetLanguage) {
    return `[${targetLanguage.toUpperCase()}] ${text.split("").reverse().join("")}`;
  }
}
