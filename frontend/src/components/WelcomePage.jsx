import styles from "./WelcomePage.module.css";

export default function WelcomePage({ user, onLogout }) {
  const initials = user.username.slice(0, 2).toUpperCase();

  return (
    <div className={styles.page}>
      <div className={styles.blob1} aria-hidden />
      <div className={styles.blob2} aria-hidden />

      <div className={styles.card}>
        {/* Avatar */}
        <div className={styles.avatar} aria-hidden>{initials}</div>

        <h1 className={styles.heading}>
          Hello,{" "}
          <span className={styles.username}>{user.username}</span>
        </h1>
        <p className={styles.subheading}>
          You've successfully signed in to your workspace. Everything looks
          great — you're all set.
        </p>

        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statValue}>0</span>
            <span className={styles.statLabel}>Notifications</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>1</span>
            <span className={styles.statLabel}>Active session</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>∞</span>
            <span className={styles.statLabel}>Possibilities</span>
          </div>
        </div>

        <button className={styles.logoutBtn} onClick={onLogout}>
          Sign out
        </button>
      </div>
    </div>
  );
}
