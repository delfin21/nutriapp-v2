"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPassword } from "../actions";
import styles from "../auth.module.css";
import AuthFeedback from "../components/auth-feedback";

export default function ForgotPasswordPage() {
  const [state, formAction, pending] = useActionState(forgotPassword, {
    error: null,
  });

  return (
    <>
      <h1 className={styles.title}>Forgot password?</h1>
      <p className={styles.subtitle}>
        Enter your registered email address to reset your password.
      </p>
      <AuthFeedback kind="recovery" />
      <form action={formAction} aria-busy={pending}>
        <div className={styles.field}>
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        {state.error && (
          <p role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        )}

        <button type="submit" className={styles.primary} disabled={pending}>
          {pending ? "Sending..." : "Send reset link"}
        </button>
      </form>
      <p className={styles.bottom}>
        <Link href="/login" className={styles.link}>
          Back to login
        </Link>
      </p>
    </>
  );
}
