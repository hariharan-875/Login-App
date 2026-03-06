import { useAuth } from "./hooks/useAuth";
import LoginPage   from "./components/LoginPage";
import WelcomePage from "./components/WelcomePage";

export default function App() {
  const { user, rememberedUsername, isLoading, error, login, logout } = useAuth();

  return user ? (
    <WelcomePage user={user} onLogout={logout} />
  ) : (
    <LoginPage
      onLogin={login}
      rememberedUsername={rememberedUsername}
      isLoading={isLoading}
      error={error}
    />
  );
}
