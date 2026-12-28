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
