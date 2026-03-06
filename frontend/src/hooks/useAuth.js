import { useState, useCallback } from "react";
import { loginUser } from "../api";

const REMEMBERED_USER_KEY = "login_app_remembered_user";

/**
 * useAuth — manages authentication state and remembered username.
 *
 * Returned shape:
 *   { user, rememberedUsername, isLoading, error, login, logout }
 */
export function useAuth() {
  const [user, setUser]       = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]     = useState("");

  // Persisted username (localStorage) — read once on hook init
  const [rememberedUsername, setRememberedUsername] = useState(
    () => localStorage.getItem(REMEMBERED_USER_KEY) || ""
  );

  const login = useCallback(async (username, password, rememberMe) => {
    setIsLoading(true);
    setError("");

    try {
      const result = await loginUser(username, password);

      if (result.success) {
        // Persist or clear the remembered username
        if (rememberMe) {
          localStorage.setItem(REMEMBERED_USER_KEY, username);
          setRememberedUsername(username);
        } else {
          localStorage.removeItem(REMEMBERED_USER_KEY);
          setRememberedUsername("");
        }
        setUser(result.user);
      } else {
        setError(result.message || "Login failed. Please try again.");
      }
    } catch {
      setError("Unable to reach the server. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError("");
  }, []);

  return { user, rememberedUsername, isLoading, error, login, logout };
}
