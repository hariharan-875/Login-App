import { useState, useEffect } from "react";
import styles from "./LoginPage.module.css";

export default function LoginPage({ onLogin, rememberedUsername, isLoading, error }) {
  const [username, setUsername] = useState(rememberedUsername || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(!!rememberedUsername);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched]   = useState({ username: false, password: false });

  // Pre-fill username if remembered
  useEffect(() => {
    if (rememberedUsername) setUsername(rememberedUsername);
  }, [rememberedUsername]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ username: true, password: true });
    if (!username.trim() || !password) return;
    onLogin(username.trim(), password, rememberMe);
  };

  const fieldError = {
    username: touched.username && !username.trim() ? "Username is required." : "",
    password: touched.password && !password       ? "Password is required." : "",
  };

  return (
    <div className={styles.page}>
      {/* Decorative blobs */}
      <div className={styles.blob1} aria-hidden />
      <div className={styles.blob2} aria-hidden />

      <div className={styles.card}>
        {/* Wordmark */}
        <div className={styles.brand}>
          <span className={styles.brandMark}>◆</span>
          <span className={styles.brandName}>Vault</span>
        </div>

        <h1 className={styles.heading}>Welcome back</h1>
        <p className={styles.subheading}>Sign in to continue to your workspace.</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {/* Server-side error banner */}
          {error && (
            <div className={styles.errorBanner} role="alert">
              <span className={styles.errorIcon}>!</span>
              {error}
            </div>
          )}

          {/* Username */}
          <div className={styles.field}>
            <label htmlFor="username" className={styles.label}>Username</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              className={`${styles.input} ${fieldError.username ? styles.inputError : ""}`}
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
              disabled={isLoading}
            />
            {fieldError.username && (
              <span className={styles.fieldError}>{fieldError.username}</span>
            )}
          </div>

          {/* Password */}
          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>Password</label>
            <div className={styles.inputWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className={`${styles.input} ${fieldError.password ? styles.inputError : ""}`}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
            {fieldError.password && (
              <span className={styles.fieldError}>{fieldError.password}</span>
            )}
          </div>

          {/* Remember me */}
          <label className={styles.rememberLabel}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
            />
            <span className={styles.checkmark} />
            Remember my username
          </label>

          {/* Submit */}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className={styles.spinner} aria-label="Signing in…" />
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <p className={styles.hint}>
          Hint: use <strong>admin</strong> / <strong>admin</strong>
        </p>
      </div>
    </div>
  );
}
