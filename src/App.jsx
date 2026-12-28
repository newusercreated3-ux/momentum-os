import { useState } from "react";

const envConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export default function App() {
  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [note, setNote] = useState("");
  const [summary, setSummary] = useState("");

  const hasFirebase = Boolean(envConfig.apiKey && envConfig.projectId);
  const hasGemini = Boolean(import.meta.env.VITE_GEMINI_API_KEY);

  function addGoal(e) {
    e.preventDefault();
    if (!goal.trim()) return;
    setGoals((prev) => [...prev, { id: Date.now(), text: goal.trim(), done: false }]);
    setGoal("");
  }

  function analyzeNote() {
    if (!note.trim()) return;
    const words = note.trim().split(/\s+/).length;
    setSummary(`Captured ${words} words. Connect Gemini API key in .env for live AI extraction.`);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">MomentumOS</h1>
            <p className="text-sm text-slate-400">Goal engine, execution tracker, and note analyzer</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700">
              Firebase: {hasFirebase ? "Configured" : "Env Pending"}
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700">
              Gemini: {hasGemini ? "Configured" : "Env Pending"}
            </span>
          </div>
        </header>

        <section className="grid md:grid-cols-2 gap-4">
          <form onSubmit={addGoal} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <h2 className="font-semibold">Goal Engine</h2>
            <div className="flex gap-2">
              <input
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Add a concrete goal..."
                className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
              />
              <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium">
                Add
              </button>
            </div>
            <ul className="space-y-2">
              {goals.map((g) => (
                <li key={g.id} className="flex items-center gap-2 text-sm bg-slate-950/70 p-2 rounded-lg">
                  <input
                    type="checkbox"
                    checked={g.done}
                    onChange={() =>
                      setGoals((prev) =>
                        prev.map((item) => (item.id === g.id ? { ...item, done: !item.done } : item))
                      )
                    }
                  />
                  <span className={g.done ? "line-through text-slate-500" : ""}>{g.text}</span>
                </li>
              ))}
            </ul>
          </form>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
            <h2 className="font-semibold">Note Analyzer</h2>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Paste study notes or session reflections..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 p-3 text-sm"
            />
            <button
              type="button"
              onClick={analyzeNote}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-medium"
            >
              Analyze Note
            </button>
            {summary && <p className="text-sm text-emerald-300 bg-slate-950 p-3 rounded-lg">{summary}</p>}
          </div>
        </section>
      </div>
    </div>
  );
}