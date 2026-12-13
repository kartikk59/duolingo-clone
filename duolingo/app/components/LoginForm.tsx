"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiPost, setToken, type AuthResponse } from "../lib/api";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = await apiPost<AuthResponse>("/api/auth/login", {
        email,
        password,
      });
      setToken(data.token);
      router.push("/learn");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not sign in. Try again.",
      );
      setLoading(false);
    }
  }

  return (
    <form className="mt-8 space-y-3" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="login-email" className="sr-only">
          Email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          autoComplete="email"
          required
          className="duo-input"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="sr-only">
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          autoComplete="current-password"
          required
          className="duo-input"
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-xl border-2 border-[#ffd0d2] bg-[#ffdfe0] px-4 py-3 text-center text-sm font-bold text-[#ea2b2b]"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className={`duo-btn duo-btn-lg mt-1 ${
          loading
            ? "cursor-wait bg-[#e5e5e5] text-[#afafaf] shadow-none"
            : "duo-btn-green"
        }`}
      >
        {loading ? "Signing in…" : "Log in"}
      </button>
    </form>
  );
}
