import TranslatorForm from "./components/TranslatorForm";

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Full-stack Demo
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Adaptive Language Translator
          </h1>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Translate using Google, LibreTranslate, or Mock strategy at runtime.
          </p>
        </header>
        <TranslatorForm />
      </div>
    </main>
  );
}
