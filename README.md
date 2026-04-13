# Adaptive Language Translator

Full-stack language translation app that dynamically switches translation behavior using the **Strategy Pattern**.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Strategies:
  - Free Google (no API key)
  - Google Translate API
  - LibreTranslate API
  - Mock strategy (for testing)

## Folder Structure

```text
Language_translator/
├─ backend/
│  ├─ src/
│  │  ├─ context/
│  │  │  └─ TranslatorContext.js
│  │  ├─ controllers/
│  │  │  └─ translateController.js
│  │  ├─ routes/
│  │  │  └─ translateRoutes.js
│  │  ├─ strategies/
│  │  │  ├─ TranslationStrategy.js
│  │  │  ├─ GoogleTranslateStrategy.js
│  │  │  ├─ LibreTranslateStrategy.js
│  │  │  └─ MockTranslateStrategy.js
│  │  ├─ app.js
│  │  └─ server.js
│  └─ .env.example
├─ frontend/
│  ├─ src/
│  │  ├─ api/
│  │  │  └─ translatorApi.js
│  │  ├─ components/
│  │  │  └─ TranslatorForm.jsx
│  │  ├─ App.jsx
│  │  ├─ main.jsx
│  │  └─ index.css
│  └─ .env.example
└─ README.md
```

## Backend Setup

1. Open terminal:
   - `cd backend`
2. Install dependencies:
   - `npm install`
3. Create env file:
   - Copy `.env.example` to `.env`
4. Update `.env` values:
   - `GOOGLE_TRANSLATE_API_KEY=...` (required for Google strategy)
   - `LIBRE_TRANSLATE_BASE_URL=...` (default public instance already configured)
   - `LIBRE_TRANSLATE_API_KEY=...` (optional, depends on provider)
5. Start backend:
   - `npm run dev`

Backend runs on: `http://localhost:5000`

## Frontend Setup

1. Open terminal:
   - `cd frontend`
2. Install dependencies:
   - `npm install`
3. Create env file:
   - Copy `.env.example` to `.env`
4. Start frontend:
   - `npm run dev`

Frontend runs on: `http://localhost:5173`

## API

### `POST /translate`

Request body:

```json
{
  "text": "Hello world",
  "targetLanguage": "fr",
  "strategyType": "mock"
}
```

Valid `strategyType` values:
- `free`
- `google`
- `libre`
- `mock`

Success response:

```json
{
  "strategyType": "mock",
  "targetLanguage": "fr",
  "translatedText": "[FR] dlrow olleH"
}
```

## How Strategy Pattern Works

- `TranslationStrategy` is the base interface-like class.
- Each concrete strategy implements `translate(text, targetLanguage)`.
- `TranslatorContext` holds strategy objects and picks one dynamically with `setStrategy(strategyType)`.
- Controller receives `strategyType` from request and routes translation through selected strategy.

## Notes

- Use `free` strategy for real translations without API keys (best-effort free endpoint).
- Use `mock` strategy for local testing without external API keys.
- Public LibreTranslate instances may have rate limits. For production, use your own instance/provider.
