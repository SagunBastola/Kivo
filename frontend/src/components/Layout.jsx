import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Trophy,
  ShieldPlus,
  UserCircle,
  LogOut,
  Sparkles,
  PlayCircle,
} from "lucide-react";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const isAdmin = user?.role && user.role !== "User";

  const navItems = [
    { to: "/", label: "Quizzes", icon: LayoutDashboard },
    { to: "/session", label: "Active Arena", icon: PlayCircle },
    { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
    ...(isAdmin ? [{ to: "/admin", label: "Admin Studio", icon: ShieldPlus }] : []),
    { to: "/profile", label: "Profile", icon: UserCircle },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between fixed inset-y-0 left-0 z-20">
        <div>
          <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-slate-900 tracking-tight text-lg">
                QuizPulse
              </span>
              <p className="text-[11px] text-slate-400 leading-none">
                Assessment Dashboard
              </p>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-3 mb-3 border border-slate-200/60">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800 truncate">
                {user?.userName || "Player"}
              </p>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                {user?.role || "User"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Best Score:{" "}
              <span className="font-semibold text-slate-800">
                {user?.highestScore ?? 0} pts
              </span>
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
