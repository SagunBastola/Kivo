import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { quizApi, sessionApi } from "../api/services";
import { useAuth } from "../context/AuthContext";
import {
  Clock,
  Layers,
  Play,
  Filter,
  Eye,
  X,
  AlertCircle,
  Trophy,
  Sparkles,
} from "lucide-react";

const DIFFICULTY_BADGES = {
  Easy: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Hard: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [page, setPage] = useState(1);

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [roundsLoading, setRoundsLoading] = useState(false);
  const [startingId, setStartingId] = useState(null);
  const [error, setError] = useState("");

  const fetchQuizzes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await quizApi.listQuizzes({
        category: category || undefined,
        difficulty: difficulty || undefined,
        page,
        limit: 9,
      });
      setQuizzes(res?.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, [category, difficulty, page]);

  const handleInspectRounds = async (quiz) => {
    setRoundsLoading(true);
    setSelectedQuiz({ ...quiz, rounds: [] });
    try {
      const res = await quizApi.listQuizRounds(quiz._id);
      setSelectedQuiz(res?.data || quiz);
    } catch (err) {
      setError(err.message);
    } finally {
      setRoundsLoading(false);
    }
  };

  const handleStartQuiz = async (quizId) => {
    setStartingId(quizId);
    setError("");
    try {
      const res = await sessionApi.startQuiz(quizId);
      navigate("/session", { state: { sessionInit: res?.data } });
    } catch (err) {
      if (err.status === 410) {
        // Backend returns 410 if quizSession cookie already exists
        navigate("/session");
      } else {
        setError(err.message);
      }
    } finally {
      setStartingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Summary Cards */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Quiz Overview
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Select a timed multi-round challenge or inspect round structure before starting.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200/80 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Personal Best
              </p>
              <p className="text-sm font-bold text-slate-900">
                {user?.highestScore ?? 0} pts
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Available
              </p>
              <p className="text-sm font-bold text-slate-900">
                {quizzes.length} Quizzes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">
          <Filter className="w-3.5 h-3.5" />
          Filters
        </div>

        <input
          type="text"
          value={category}
          onChange={(e) => {
            setPage(1);
            setCategory(e.target.value);
          }}
          placeholder="Filter by category (e.g., Science, CS)..."
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-sm w-64 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        />

        <select
          value={difficulty}
          onChange={(e) => {
            setPage(1);
            setDifficulty(e.target.value);
          }}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
        >
          <option value="">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        {(category || difficulty) && (
          <button
            onClick={() => {
              setCategory("");
              setDifficulty("");
              setPage(1);
            }}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 px-2.5 py-1.5"
          >
            Reset
          </button>
        )}
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button onClick={() => setError("")} className="text-rose-500 hover:text-rose-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quiz Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-48 bg-white rounded-2xl border border-slate-200/70 animate-pulse p-6"
            />
          ))}
        </div>
      ) : quizzes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
          <p className="text-slate-700 font-semibold">No quizzes matched your filters</p>
          <p className="text-sm text-slate-400 mt-1">
            Try clearing the category or difficulty filter, or create one in Admin Studio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {quizzes.map((quiz) => {
            const title = quiz.quizName || quiz.title || "Untitled Quiz";
            const badgeClass =
              DIFFICULTY_BADGES[quiz.difficulty] ||
              "bg-slate-100 text-slate-700 border-slate-200";

            return (
              <div
                key={quiz._id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between hover:border-indigo-200 hover:shadow-sm transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      {quiz.category || "General"}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                    >
                      {quiz.difficulty || "Standard"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
                    {title}
                  </h3>

                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {Math.round((quiz.durationSec ?? 600) / 60)} min total
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleInspectRounds(quiz)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Rounds
                  </button>
                  <button
                    onClick={() => handleStartQuiz(quiz._id)}
                    disabled={startingId === quiz._id}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-2xs disabled:opacity-60 transition"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {startingId === quiz._id ? "Starting..." : "Start Quiz"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-end gap-2">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
        >
          Previous
        </button>
        <span className="text-xs font-medium text-slate-500 px-2">Page {page}</span>
        <button
          disabled={quizzes.length < 9}
          onClick={() => setPage((p) => p + 1)}
          className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
        >
          Next
        </button>
      </div>

      {/* Round Preview Modal */}
      {selectedQuiz && (
        <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-[2px] flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedQuiz.quizName || selectedQuiz.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Round breakdown & time limits
                </p>
              </div>
              <button
                onClick={() => setSelectedQuiz(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {roundsLoading ? (
              <div className="py-8 text-center text-sm text-slate-400">
                Loading rounds...
              </div>
            ) : !selectedQuiz.rounds?.length ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No rounds configured for this quiz yet.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {selectedQuiz.rounds.map((r, idx) => (
                  <div
                    key={r._id || idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {r.roundName}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Layers className="w-3 h-3" /> Round {idx + 1}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {r.durationSec ?? 60}s
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setSelectedQuiz(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const id = selectedQuiz._id;
                  setSelectedQuiz(null);
                  handleStartQuiz(id);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                Start Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
