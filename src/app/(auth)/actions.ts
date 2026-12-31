"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type LoginState = {
  error: string | null;
};

export async function login(
  previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return {
      ...previousState,
      error: "Please enter your email and password.",
    };
  }

  try {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.session) {
      return {
        error: "Unable to log in. Check your credentials.",
      };
    }
  } catch {
    return {
      error: "Unable to log in right now. Please try again.",
    };
  }

  redirect("/auth/session");
}
export async function logout() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut({
    scope: "local",
  });

  if (error) {
    redirect("/auth/session?logout=failed");
  }

  redirect("/login");
}
type RegisterState = {
  error: string | null;
};

export async function register(
  previousState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  const role = formData.get("role");
  const acknowledgment = formData.get("demoAcknowledgment");

  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof confirmPassword !== "string" ||
    !fullName.trim() ||
    !email.trim()
  ) {
    return {
      ...previousState,
      error: "Please complete all required fields.",
    };
  }

  if (role !== "buyer" && role !== "farmer") {
    return { error: "Invalid account type." };
  }

  if (password.length < 8) {
    return {
      error: "Password must contain at least 8 characters.",
    };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  if (acknowledgment !== "on") {
    return {
      error: "Please acknowledge the demonstration requirements.",
    };
  }

  const siteUrl = process.env.AUTH_SITE_URL;

  if (!siteUrl) {
    return {
      error: "Registration is temporarily unavailable.",
    };
  }

  try {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: new URL("/auth/callback", siteUrl).toString(),
        data: {
          full_name: fullName.trim(),
          requested_role: role,
        },
      },
    });

    if (error || !data.user) {
      return {
        error:
          "Unable to register. Please check your details or try again later.",
      };
    }

    if (data.session) {
      await supabase.auth.signOut({ scope: "local" });

      return {
        error: "Email confirmation is not configured correctly.",
      };
    }
  } catch {
    return {
      error: "Registration is temporarily unavailable.",
    };
  }

  redirect("/check-email?flow=signup");
}
type ForgotPasswordState = {
  error: string | null;
};

export async function forgotPassword(
  previousState: ForgotPasswordState,
  formData: FormData,
): Promise<ForgotPasswordState> {
  const email = formData.get("email");

  if (typeof email !== "string" || !email.trim()) {
    return {
      error: "Please enter your email address.",
    };
  }

  const siteUrl = process.env.AUTH_SITE_URL;

  if (!siteUrl) {
    return {
      error: "Password recovery is temporarily unavailable.",
    };
  }

  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: new URL("/auth/recovery", siteUrl).toString(),
    });

    if (error) {
      console.warn("Password recovery request failed.");
    }
  } catch {
    console.warn("Password recovery request failed.");
  }

  redirect("/check-email?flow=recovery");
}
type ResetPasswordState = {
  error: string | null;
};

export async function resetPassword(
  previousState: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (typeof password !== "string" || typeof confirmPassword !== "string") {
    return { error: "Please complete all fields." };
  }

  if (password.length < 8) {
    return {
      error: "Password must contain at least 8 characters.",
    };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  let passwordUpdated = false;

  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return {
        error: "Your session is invalid. Request a new reset link.",
      };
    }

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      return {
        error: "Unable to update your password. Please try again.",
      };
    }

    passwordUpdated = true;

    const { error: logoutError } = await supabase.auth.signOut({
      scope: "global",
    });

    if (logoutError) {
      return {
        error:
          "Password updated, but sign-out failed. Please sign out manually.",
      };
    }
  } catch {
    return {
      error: passwordUpdated
        ? "Password updated, but sign-out failed."
        : "Unable to update your password. Please try again.",
    };
  }

  redirect("/login?reset=success");
}
