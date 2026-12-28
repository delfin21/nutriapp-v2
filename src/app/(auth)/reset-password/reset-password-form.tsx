"use client";

import { useActionState } from "react";
import { resetPassword } from "../actions";
import { PasswordField } from "../components/password-field";
import styles from "../auth.module.css";

export default function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(resetPassword, {
    error: null,
  });

  return (
    <>
      <h1 className={styles.title}>Reset your password</h1>

      <p className={styles.subtitle}>
        Create a new password for your Nutri App account.
      </p>

      <form action={formAction} aria-busy={pending}>
        <PasswordField
          id="password"
          name="password"
          label="New password"
          placeholder="Enter your new password"
          autoComplete="new-password"
          minLength={8}
        />

        <p className={styles.help}>Use at least 8 characters.</p>

        <PasswordField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm new password"
          placeholder="Confirm your new password"
          autoComplete="new-password"
          minLength={8}
        />

        {state.error && (
          <p role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        )}

        <button type="submit" className={styles.primary} disabled={pending}>
          {pending ? "Updating..." : "Reset password"}
        </button>
      </form>
    </>
  );
}
