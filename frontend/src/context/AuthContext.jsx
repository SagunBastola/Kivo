import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/services";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const res = await authApi.currentUser();
      // currentProfile returns ApiResponse(200, user) -> res.data is the user object
      setUser(res?.data || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    // Note: loginUser returns new ApiResponse(200, "User logged Sucessfully", { user, refreshToken })
    // Depending on your ApiResponse class parameter order, user may live in res.message.user or res.data.user
    const extractedUser =
      res?.message?.user || res?.data?.user || (await authApi.currentUser())?.data;
    setUser(extractedUser);
    return extractedUser;
  };

  const register = async (payload) => {
    return authApi.register(payload);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, register, logout, refreshUser: fetchUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
