"use client";

import { useState, useActionState } from "react";
import { login } from "../actions";
import Link from "next/link";
import styles from "../auth.module.css";
import AuthFeedback from "../components/auth-feedback";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, pending] = useActionState(login, { error: null });
  return (
    <>
      <h2 className={styles.title}>Welcome back</h2>
      <p className={styles.subtitle}>Log in to your Nutri App account.</p>
      <AuthFeedback kind="login" />
      <form action={formAction} aria-busy={pending}>
        <div className={styles.field}>
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="username"
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>

          <div className={styles.password}>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className={styles.actions}>
          <Link href="/forgot-password" className={styles.link}>
            Forgot password?
          </Link>
        </div>

        {state.error && (
          <p role="alert" className="mb-3 text-sm text-destructive">
            {state.error}
          </p>
        )}

        <button type="submit" className={styles.primary} disabled={pending}>
          {pending ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className={styles.bottom}>
        Don&apos;t have an account?{" "}
        <Link href="/register" className={styles.link}>
          Register now
        </Link>
      </p>
    </>
  );
}
