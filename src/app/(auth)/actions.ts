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
