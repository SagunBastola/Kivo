import { useEffect, useState } from "react";
import { rankingApi } from "../api/services";
import { useAuth } from "../context/AuthContext";
import { Trophy, Medal, RefreshCw } from "lucide-react";

export default function LeaderboardPage() {
  const { user } = useAuth();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const res = await rankingApi.getLeaderboard();
      setLeaders(res?.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Global Leaderboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Ranked by highest single-session score across all quizzes.
          </p>
        </div>

        <button
          onClick={loadLeaderboard}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-6 w-24">Rank</th>
              <th className="py-3.5 px-6">Player</th>
              <th className="py-3.5 px-6 text-right">Highest Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {loading ? (
              <tr>
                <td colSpan={3} className="py-10 text-center text-slate-400">
                  Loading rankings...
                </td>
              </tr>
            ) : leaders.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-10 text-center text-slate-400">
                  No scores recorded yet.
                </td>
              </tr>
            ) : (
              leaders.map((entry, index) => {
                const rank = index + 1;
                const isMe = entry.userName === user?.userName;

                return (
                  <tr
                    key={`${entry.userName}-${rank}`}
                    className={isMe ? "bg-indigo-50/50" : "hover:bg-slate-50/60"}
                  >
                    <td className="py-3.5 px-6 font-bold">
                      {rank === 1 ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-600">
                          <Trophy className="w-4 h-4" /> #1
                        </span>
                      ) : rank === 2 ? (
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                          <Medal className="w-4 h-4" /> #2
                        </span>
                      ) : rank === 3 ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-700">
                          <Medal className="w-4 h-4" /> #3
                        </span>
                      ) : (
                        <span className="text-slate-400">#{rank}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-slate-900">
                      {entry.userName}
                      {isMe && (
                        <span className="ml-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                          You
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-right font-bold text-slate-900">
                      {entry.highestScore ?? 0} pts
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
