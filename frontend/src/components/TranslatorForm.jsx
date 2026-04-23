import { useState } from "react";
import { requestTranslation } from "../api/translatorApi";

const languages = [
  { label: "Kannada", value: "kn" },
  { label: "Tamil", value: "ta" },
  { label: "Telugu", value: "te" },
  { label: "Hindi", value: "hi" },
  { label: "French", value: "fr" },
  { label: "Spanish", value: "es" },
  { label: "German", value: "de" },
  { label: "Japanese", value: "ja" }
  
];

const strategies = [
  { label: "AI Translation (OpenAI)", value: "openai" },
  { label: "Free Google (No API key)", value: "free" },
  { label: "Google Translate API", value: "google" },
  { label: "LibreTranslate API", value: "libre" },
  { label: "Mock Strategy (Testing)", value: "mock" }
];

export default function TranslatorForm() {
  const [text, setText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("fr");
  const [strategyType, setStrategyType] = useState("free");
  const [translatedText, setTranslatedText] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  

  const handleTranslate = async () => {
    setError("");
    setTranslatedText("");

    if (!text.trim()) {
      setError("Please enter text to translate.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await requestTranslation({
        text,
        targetLanguage,
        strategyType
      });
      setTranslatedText(response.translatedText);
      speakText(response.translatedText);

    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  };


  const startVoiceInput = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported in this browser");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US"; 
  recognition.continuous = true;// you can change later
  recognition.interimResults = true;

  recognition.start();

  recognition.onresult = async (event) => {
  const speechText = event.results[0][0].transcript;

  setText(speechText); // show in textarea
  setError("");
  setTranslatedText("");

  if (!speechText.trim()) return;

  try {
    setIsLoading(true);

    const response = await requestTranslation({
      text: speechText,
      targetLanguage,
      strategyType
    });

    setTranslatedText(response.translatedText);
    speakText(response.translatedText);
  } catch (apiError) {
    setError(apiError.message);
  } finally {
    setIsLoading(false);
  }
};

  recognition.onerror = (event) => {
    console.error("Speech error:", event.error);
  };
};

const speakText = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);

  const loadVoicesAndSpeak = () => {
    const voices = speechSynthesis.getVoices();

    let selectedVoice = voices.find((voice) =>
      voice.lang.toLowerCase().includes(targetLanguage)
    );

    if (!selectedVoice) {
      selectedVoice = voices.find((voice) =>
        voice.lang.toLowerCase().includes("en")
      );
    }
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    } else {
      utterance.lang = targetLanguage;
    }

    speechSynthesis.speak(utterance);
  };

  if (speechSynthesis.getVoices().length === 0) {
    speechSynthesis.onvoiceschanged = loadVoicesAndSpeak;
  } else {
    loadVoicesAndSpeak();
  }
};
  return (
    <div className="mx-auto w-full max-w-3xl rounded-3xl border border-white/20 bg-white/95 p-6 shadow-2xl backdrop-blur sm:p-8">
      <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
        Translator Workspace
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Select language and strategy, then run translation.
      </p>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Text to Translate
        </label>
        <textarea
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type text here..."
          rows={6}
        />
        <div className="flex gap-2 mt-2">
  <button
    onClick={startVoiceInput}
    className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
  >
    🎤 Speak
  </button>

  
</div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Target Language
          <select
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            value={targetLanguage}
            onChange={(event) => setTargetLanguage(event.target.value)}
          >
            {languages.map((language) => (
              <option key={language.value} value={language.value}>
                {language.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium text-slate-700">
          Strategy
          <select
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            value={strategyType}
            onChange={(event) => setStrategyType(event.target.value)}
          >
            {strategies.map((strategy) => (
              <option key={strategy.value} value={strategy.value}>
                {strategy.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:from-indigo-400 disabled:to-blue-400"
        onClick={handleTranslate}
        disabled={isLoading}
      >
        {isLoading ? "Translating..." : "Translate"}
      </button>

      {error && (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {translatedText && (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
            Translated Text
          </h2>
          <p className="mt-2 text-base text-slate-900">{translatedText}</p>

           <button
      onClick={() => speakText(translatedText)}
      className="mt-3 rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
    >
      🔊 Listen
    </button>

        </div>
      )}
    </div>
  );
}
