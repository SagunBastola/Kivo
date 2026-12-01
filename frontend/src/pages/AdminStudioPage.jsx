import { useEffect, useState } from "react";
import { adminApi, quizApi } from "../api/services";
import { PlusCircle, CheckCircle2, AlertCircle, Layers, HelpCircle } from "lucide-react";

export default function AdminStudioPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuizId, setSelectedQuizId] = useState("");
  const [rounds, setRounds] = useState([]);
  const [selectedRoundId, setSelectedRoundId] = useState("");

  const [banner, setBanner] = useState({ type: "", text: "" });

  // 1. Create Quiz state
  const [quizForm, setQuizForm] = useState({
    quizName: "",
    category: "",
    difficulty: "Medium",
    durationSec: 600,
  });

  // 2. Add Round state
  const [roundForm, setRoundForm] = useState({
    roundName: "",
    durationSec: 90,
  });

  // 3. Add Question state
  const [questionText, setQuestionText] = useState("");
  const [points, setPoints] = useState(1);
  const [options, setOptions] = useState([
    { text: "", isCorrect: true },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
  ]);

  const loadQuizzes = async () => {
    try {
      const res = await quizApi.listQuizzes({ limit: 50 });
      const list = res?.data || [];
      setQuizzes(list);
      if (list.length && !selectedQuizId) {
        setSelectedQuizId(list[0]._id);
      }
    } catch (err) {
      setBanner({ type: "error", text: err.message });
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  useEffect(() => {
    if (!selectedQuizId) return;
    quizApi
      .listQuizRounds(selectedQuizId)
      .then((res) => {
        const rList = res?.data?.rounds || [];
        setRounds(rList);
        setSelectedRoundId(rList[0]?._id || "");
      })
      .catch(() => setRounds([]));
  }, [selectedQuizId]);

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    setBanner({ type: "", text: "" });
    try {
      const res = await adminApi.createQuiz({
        ...quizForm,
        durationSec: Number(quizForm.durationSec),
      });
      setBanner({ type: "success", text: `Quiz "${quizForm.quizName}" created!` });
      setQuizForm({ quizName: "", category: "", difficulty: "Medium", durationSec: 600 });
      await loadQuizzes();
      if (res?.data?._id) setSelectedQuizId(res.data._id);
    } catch (err) {
      setBanner({ type: "error", text: err.message });
    }
  };

  const handleAddRound = async (e) => {
    e.preventDefault();
    if (!selectedQuizId) return;
    setBanner({ type: "", text: "" });
    try {
      const res = await adminApi.addRound(selectedQuizId, {
        roundName: roundForm.roundName,
        durationSec: Number(roundForm.durationSec),
      });
      setBanner({ type: "success", text: `Round "${roundForm.roundName}" added!` });
      setRoundForm({ roundName: "", durationSec: 90 });
      const updated = await quizApi.listQuizRounds(selectedQuizId);
      const rList = updated?.data?.rounds || [];
      setRounds(rList);
      if (res?.data?._id) setSelectedRoundId(res.data._id);
    } catch (err) {
      setBanner({ type: "error", text: err.message });
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!selectedQuizId || !selectedRoundId) return;
    const validOptions = options.filter((o) => o.text.trim() !== "");
    if (validOptions.length < 2) {
      setBanner({ type: "error", text: "Provide at least 2 answer options." });
      return;
    }
    try {
      await adminApi.addQuestion(selectedQuizId, selectedRoundId, {
        questionText,
        points: Number(points),
        options: validOptions,
      });
      setBanner({ type: "success", text: "Question added to round!" });
      setQuestionText("");
      setPoints(1);
      setOptions([
        { text: "", isCorrect: true },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ]);
    } catch (err) {
      setBanner({ type: "error", text: err.message });
    }
  };

  const setCorrectIndex = (idx) => {
    setOptions((prev) => prev.map((o, i) => ({ ...o, isCorrect: i === idx })));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Admin Quiz Studio
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Create quizzes, attach timed rounds, and populate multiple-choice questions.
        </p>
      </div>

      {banner.text && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            banner.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Create Quiz */}
        <form
          onSubmit={handleCreateQuiz}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <PlusCircle className="w-4 h-4 text-indigo-600" />
            <h2>1. Create New Quiz</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Quiz Name
            </label>
            <input
              type="text"
              required
              value={quizForm.quizName}
              onChange={(e) => setQuizForm({ ...quizForm, quizName: e.target.value })}
              placeholder="e.g., Data Structures Sprint"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Category
              </label>
              <input
                type="text"
                required
                value={quizForm.category}
                onChange={(e) => setQuizForm({ ...quizForm, category: e.target.value })}
                placeholder="Computer Science"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Difficulty
              </label>
              <select
                value={quizForm.difficulty}
                onChange={(e) =>
                  setQuizForm({ ...quizForm, difficulty: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Total Duration (seconds)
            </label>
            <input
              type="number"
              min={30}
              required
              value={quizForm.durationSec}
              onChange={(e) =>
                setQuizForm({ ...quizForm, durationSec: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
          >
            Create Quiz
          </button>
        </form>

        {/* Step 2: Add Round */}
        <form
          onSubmit={handleAddRound}
          className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <Layers className="w-4 h-4 text-indigo-600" />
            <h2>2. Add Round to Quiz</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Target Quiz
            </label>
            <select
              value={selectedQuizId}
              onChange={(e) => setSelectedQuizId(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            >
              {quizzes.map((q) => (
                <option key={q._id} value={q._id}>
                  {q.quizName || q.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Round Name
            </label>
            <input
              type="text"
              required
              value={roundForm.roundName}
              onChange={(e) =>
                setRoundForm({ ...roundForm, roundName: e.target.value })
              }
              placeholder="e.g., Rapid Fire"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Round Duration (seconds)
            </label>
            <input
              type="number"
              min={15}
              required
              value={roundForm.durationSec}
              onChange={(e) =>
                setRoundForm({ ...roundForm, durationSec: e.target.value })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={!selectedQuizId}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold disabled:opacity-50"
          >
            Add Round
          </button>
        </form>
      </div>

      {/* Step 3: Add Question */}
      <form
        onSubmit={handleAddQuestion}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-slate-900 font-bold">
          <HelpCircle className="w-4 h-4 text-indigo-600" />
          <h2>3. Add Question to Round</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Quiz
            </label>
            <select
              value={selectedQuizId}
              onChange={(e) => setSelectedQuizId(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            >
              {quizzes.map((q) => (
                <option key={q._id} value={q._id}>
                  {q.quizName || q.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Round
            </label>
            <select
              value={selectedRoundId}
              onChange={(e) => setSelectedRoundId(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            >
              {rounds.length === 0 && <option value="">No rounds yet</option>}
              {rounds.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.roundName} ({r.durationSec}s)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Points
            </label>
            <input
              type="number"
              min={1}
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Question Prompt
          </label>
          <input
            type="text"
            required
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="What is the average time complexity of binary search?"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
          />
        </div>

        <div className="space-y-2.5">
          <label className="block text-xs font-semibold text-slate-600">
            Options (select radio button for correct answer)
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {options.map((opt, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${
                  opt.isCorrect
                    ? "border-emerald-300 bg-emerald-50/40"
                    : "border-slate-200 bg-slate-50/40"
                }`}
              >
                <input
                  type="radio"
                  name="correctOption"
                  checked={opt.isCorrect}
                  onChange={() => setCorrectIndex(idx)}
                  className="accent-emerald-600"
                />
                <input
                  type="text"
                  value={opt.text}
                  onChange={(e) => {
                    const next = [...options];
                    next[idx].text = e.target.value;
                    setOptions(next);
                  }}
                  placeholder={`Option ${idx + 1}`}
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!selectedRoundId}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold disabled:opacity-50"
        >
          Save Question
        </button>
      </form>
    </div>
  );
}
