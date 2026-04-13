export class TranslationStrategy {
  async translate(_text, _targetLanguage) {
    throw new Error("translate() must be implemented by strategy");
  }
}
