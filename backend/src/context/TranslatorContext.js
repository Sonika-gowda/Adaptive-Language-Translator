import { GoogleTranslateStrategy } from "../strategies/GoogleTranslateStrategy.js";
import { LibreTranslateStrategy } from "../strategies/LibreTranslateStrategy.js";
import { MockTranslateStrategy } from "../strategies/MockTranslateStrategy.js";
import { FreeGoogleTranslateStrategy } from "../strategies/FreeGoogleTranslateStrategy.js";
import OpenAIStrategy from "../strategies/OpenAIStrategy.js";

export class TranslatorContext {
  constructor(config) {
    this.strategies = {
      openai: new OpenAIStrategy(),
      google: new GoogleTranslateStrategy(config.googleApiKey),
      libre: new LibreTranslateStrategy(
        config.libreBaseUrl,
        config.libreApiKey
      ),
      free: new FreeGoogleTranslateStrategy(),
      mock: new MockTranslateStrategy()
    };
  }

  setStrategy(strategyType) {
    const strategy = this.strategies[strategyType];
    if (!strategy) {
      throw new Error(`Unsupported strategy type: ${strategyType}`);
    }
    this.activeStrategy = strategy;
  }

  async translate(text, targetLanguage) {
    if (!this.activeStrategy) {
      throw new Error("Translation strategy not selected");
    }
    return this.activeStrategy.translate(text, targetLanguage);
  }
}
