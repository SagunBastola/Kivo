import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sessionApi } from "../api/services";
import { useAuth } from "../context/AuthContext";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  AlertTriangle,
  Award,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

function formatSeconds(msRemaining) {
  const totalSec = Math.max(0, Math.floor(msRemaining / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function ActiveSessionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [sessionData, setSessionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noActiveSession, setNoActiveSession] = useState(false);
  const [completedBanner, setCompletedBanner] = useState("");
  const [error, setError] = useState("");

  const [score, setScore] = useState(0);
  const [answeredMap, setAnsweredMap] = useState({}); // { [questionId]: { selectedOptionId, isCorrect, pointsEarned } }
  const [submittingQ, setSubmittingQ] = useState(null);

  // Clock offset between serverNow and Date.now()
  const clockOffsetRef = useRef(0);
  const [now, setNow] = useState(Date.now());

  const loadCurrentRound = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await sessionApi.getCurrentRound();
      // If attempt expired/completed, backend clears cookie & returns ApiResponse(200, "Attempt is completed")
      if (typeof res?.data === "string" || !res?.data?.questions) {
        setCompletedBanner(res?.data || res?.message || "Quiz session completed");
        setSessionData(null);
        await refreshUser();
        return;
      }

      const payload = res.data;
      if (payload.serverNow) {
        clockOffsetRef.current = payload.serverNow - Date.now();
      }
      setSessionData(payload);
      setNoActiveSession(false);
    } catch (err) {
      if (err.status === 404 || err.status === 401) {
        setNoActiveSession(true);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCurrentRound();
  }, [location.key]);

  // Live 1-second timer tick
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now() + clockOffsetRef.current);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-sync when round timer reaches 0
  useEffect(() => {
    if (!sessionData?.roundExpiresAt) return;
    if (now >= sessionData.roundExpiresAt) {
      loadCurrentRound();
    }
  }, [now, sessionData?.roundExpiresAt]);

  const handleSelectOption = async (questionId, selectedOptionId) => {
    if (answeredMap[questionId] || submittingQ === questionId) return;
    setSubmittingQ(questionId);
    setError("");
    try {
      const res = await sessionApi.submitAnswer(questionId, selectedOptionId);
      const d = res?.data;
      setAnsweredMap((prev) => ({
        ...prev,
        [questionId]: {
          selectedOptionId,
          isCorrect: d?.isCorrect,
          pointsEarned: d?.pointsEarned ?? 0,
        },
      }));
      if (typeof d?.currentScore === "number") {
        setScore(d.currentScore);
      }
    } catch (err) {
      setError(err.message);
      if (err.message?.includes("completed") || err.message?.includes("expired")) {
        loadCurrentRound();
      }
    } finally {
      setSubmittingQ(null);
    }
  };

  const handleEndSession = async () => {
    try {
      await sessionApi.endSession();
      await refreshUser();
      setCompletedBanner("Session submitted! Your highest score has been updated.");
      setSessionData(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
        Syncing active quiz session...
      </div>
    );
  }

  if (completedBanner) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <Award className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Quiz Finished</h2>
        <p className="text-sm text-slate-500 mt-1">{completedBanner}</p>
        <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
          <p className="text-xs uppercase font-semibold text-slate-400">Session Score</p>
          <p className="text-3xl font-bold text-indigo-600 mt-1">{score} pts</p>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Quizzes
          </button>
          <button
            onClick={() => navigate("/leaderboard")}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
          >
            View Leaderboard
          </button>
        </div>
      </div>
    );
  }

  if (noActiveSession || !sessionData) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <h2 className="text-lg font-bold text-slate-900">No Active Quiz Session</h2>
        <p className="text-sm text-slate-500 mt-1">
          Start any quiz from the dashboard to enter the live timed arena.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse Quizzes
        </button>
      </div>
    );
  }

  const roundMsLeft = Math.max(0, (sessionData.roundExpiresAt || 0) - now);
  const quizMsLeft = Math.max(0, (sessionData.quizExpiresAt || 0) - now);
  const isRoundUrgent = roundMsLeft < 15000;

  return (
    <div className="space-y-6">
      {/* Top Sticky Telemetry Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Round {(sessionData.currentRoundIndex ?? 0) + 1}
          </span>
          <h1 className="text-xl font-bold text-slate-900">
            {sessionData.roundName || `Round ${(sessionData.currentRoundIndex ?? 0) + 1}`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Round Countdown */}
          <div
            className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 ${
              isRoundUrgent
                ? "bg-rose-50 border-rose-200 text-rose-700"
                : "bg-slate-50 border-slate-200 text-slate-800"
            }`}
          >
            <Clock className="w-4 h-4" />
            <div>
              <p className="text-[10px] uppercase font-semibold opacity-70">Round Time</p>
              <p className="text-sm font-bold font-mono">{formatSeconds(roundMsLeft)}</p>
            </div>
          </div>

          {/* Total Quiz Countdown */}
          <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400" />
            <div>
              <p className="text-[10px] uppercase font-semibold text-slate-400">
                Quiz Total
              </p>
              <p className="text-sm font-bold font-mono">{formatSeconds(quizMsLeft)}</p>
            </div>
          </div>

          {/* Live Score */}
          <div className="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700">
            <p className="text-[10px] uppercase font-semibold">Live Score</p>
            <p className="text-sm font-bold">{score} pts</p>
          </div>

          <button
            onClick={loadCurrentRound}
            title="Sync round state"
            className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={handleEndSession}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Flag className="w-3.5 h-3.5" />
            Finish Quiz
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {(sessionData.questions || []).map((q, qIdx) => {
          const result = answeredMap[q._id];
          const isLocked = Boolean(result);

          return (
            <div
              key={q._id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    Q{qIdx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900 leading-snug">
                    {q.questionText}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {q.points ?? 1} pt{(q.points ?? 1) > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-10">
                {(q.options || []).map((opt) => {
                  const isChosen = result?.selectedOptionId === opt._id;
                  let btnStyle =
                    "border-slate-200 bg-slate-50/50 hover:bg-indigo-50/50 hover:border-indigo-300 text-slate-800";

                  if (isChosen && result?.isCorrect) {
                    btnStyle =
                      "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium";
                  } else if (isChosen && !result?.isCorrect) {
                    btnStyle = "border-rose-500 bg-rose-50 text-rose-900 font-medium";
                  } else if (isLocked) {
                    btnStyle = "border-slate-200/60 bg-slate-50/30 text-slate-400";
                  }

                  return (
                    <button
                      key={opt._id}
                      disabled={isLocked || submittingQ === q._id}
                      onClick={() => handleSelectOption(q._id, opt._id)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-2 transition ${btnStyle}`}
                    >
                      <span>{opt.text}</span>
                      {isChosen && result?.isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {isChosen && !result?.isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
