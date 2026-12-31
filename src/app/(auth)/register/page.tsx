"use client";

import { useState, useActionState } from "react";
import Link from "next/link";
import { PasswordField } from "../components/password-field";
import styles from "../auth.module.css";
import { register } from "../actions";

export default function RegisterPage() {
  const [role, setRole] = useState<"buyer" | "farmer">("buyer");
  const [state, formAction, pending] = useActionState(register, {
    error: null,
  });

  return (
    <>
      <h2 className={styles.title}>Create your account</h2>

      <p className={styles.subtitle}>Choose how you want to use Nutri App.</p>

      <form action={formAction} aria-busy={pending}>
        <fieldset className={styles.roleSet}>
          <legend className={styles.legend}>Account type</legend>

          <div className={styles.roles}>
            <label className={styles.role}>
              <input
                type="radio"
                name="role"
                value="buyer"
                checked={role === "buyer"}
                onChange={() => setRole("buyer")}
              />
              <span>
                <strong>Buyer</strong>
                <small>Find and buy crops</small>
              </span>
            </label>

            <label className={styles.role}>
              <input
                type="radio"
                name="role"
                value="farmer"
                checked={role === "farmer"}
                onChange={() => setRole("farmer")}
              />
              <span>
                <strong>Farmer</strong>
                <small>List and sell crops</small>
              </span>
            </label>
          </div>
        </fieldset>

        {role === "farmer" && (
          <p className={styles.notice}>
            Farmer accounts must complete verification before publishing
            products.
          </p>
        )}

        <div className={styles.field}>
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />
        </div>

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

        <PasswordField
          id="password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          minLength={8}
        />

        <p className={styles.help}>Use at least 8 characters.</p>

        <PasswordField
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
        />

        <label className={styles.policy}>
          <input type="checkbox" name="demoAcknowledgment" required />
          <span>
            I understand this is a portfolio demonstration and will use
            fictional data only.
          </span>
        </label>

        {state.error && (
          <p role="alert" className="text-sm text-destructive">
            {state.error}
          </p>
        )}

        <button type="submit" className={styles.primary} disabled={pending}>
          {pending ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className={styles.bottom}>
        Already have an account?{" "}
        <Link href="/login" className={styles.link}>
          Log in
        </Link>
      </p>
    </>
  );
}
