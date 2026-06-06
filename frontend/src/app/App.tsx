import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { AppShell } from "./components/AppShell";

interface User {
  name: string;
  role: string;
  email: string;
}

export default function App() {
  {/* MARKER-MAKE-KIT-INVOKED */}
  const [user, setUser] = useState<User | null>(null);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return <AppShell user={user} onLogout={() => setUser(null)} />;
}
