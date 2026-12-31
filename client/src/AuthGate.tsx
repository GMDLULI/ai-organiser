import { useEffect, useState, type ReactNode, type SubmitEvent } from "react";
import styled from "styled-components";
import { UserContext, type User } from "./user";
import { Form, Screen, Logout } from "./pages/style/styles";



async function auth(path: string, body?: unknown) {
  const res = await fetch(`/api/auth/${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => undefined);
  if (!res.ok) throw new Error(data?.error ?? "Is the server running?");
  return data as User;
}

export default function AuthGate({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [signingUp, setSigningUp] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    auth("me").then(setUser).catch(() => {}).finally(() => setChecking(false));
  }, []);

  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      setUser(await auth(signingUp ? "register" : "login", Object.fromEntries(new FormData(e.currentTarget))));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  if (checking) return null;

  if (user) {
    return (
      <UserContext.Provider value={user}>
        <Logout onClick={logout}>Log out</Logout>
        {children}
      </UserContext.Provider>
    );
  }

  return (
    <Screen>
      <Form onSubmit={submit}>
        <h1>{signingUp ? "Sign up" : "Log in"}</h1>
        {signingUp && <label>Name<input name="name" autoComplete="given-name" required maxLength={40} /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete={signingUp ? "new-password" : "current-password"} required minLength={8} /></label>
        {error && <p role="alert">{error}</p>}
        <button>{signingUp ? "Create account" : "Log in"}</button>
        <button type="button" onClick={() => { setSigningUp(!signingUp); setError(""); }}>
          {signingUp ? "I already have an account" : "Create an account"}
        </button>
      </Form>
    </Screen>
  );
}
