import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/services";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [userName, setUserName] = useState(user?.userName || "");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });

  const handleUpdateName = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    try {
      const res = await authApi.updateUser(userName);
      if (res?.data) setUser(res.data);
      setMsg({ type: "success", text: "Username updated successfully." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    try {
      await authApi.changePassword(newPassword);
      setNewPassword("");
      setMsg({ type: "success", text: "Password changed successfully." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Account Settings
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage your profile details and security credentials.
        </p>
      </div>

      {msg.text && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
            msg.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-700"
          }`}
        >
          {msg.type === "success" ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span>{msg.text}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase font-semibold text-slate-400">Signed in as</p>
          <p className="text-lg font-bold text-slate-900 mt-0.5">{user?.email}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            Role: <span className="font-semibold text-slate-700">{user?.role || "User"}</span> ·
            Highest Score:{" "}
            <span className="font-semibold text-indigo-600">
              {user?.highestScore ?? 0} pts
            </span>
          </p>
        </div>
      </div>

      <form
        onSubmit={handleUpdateName}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900">Update Username</h2>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Username
          </label>
          <input
            type="text"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
        >
          Save Username
        </button>
      </form>

      <form
        onSubmit={handleChangePassword}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900">Change Password</h2>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            New Password
          </label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
