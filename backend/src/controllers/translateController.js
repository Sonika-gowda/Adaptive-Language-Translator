import { TranslatorContext } from "../context/TranslatorContext.js";

let translatorContext;

const getTranslatorContext = () => {
  if (!translatorContext) {
    translatorContext = new TranslatorContext({
      googleApiKey: process.env.GOOGLE_TRANSLATE_API_KEY,
      libreApiKey: process.env.LIBRE_TRANSLATE_API_KEY,
      libreBaseUrl: process.env.LIBRE_TRANSLATE_BASE_URL
    });
  }
  return translatorContext;
};

export const translateText = async (req, res, next) => {
  try {
    const { text, targetLanguage, strategyType } = req.body;

    if (!text || !targetLanguage || !strategyType) {
      return res.status(400).json({
        message: "text, targetLanguage, and strategyType are required"
      });
    }

    const context = getTranslatorContext();
    context.setStrategy(strategyType);
    const translatedText = await context.translate(text, targetLanguage);

    return res.status(200).json({
      strategyType,
      targetLanguage,
      translatedText
    });
  } catch (error) {
    return next(error);
  }
};
