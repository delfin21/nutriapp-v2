import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import styles from "../../auth.module.css";
import { logout } from "../../actions";

export const dynamic = "force-dynamic";

export default async function SessionPage({
  searchParams,
}: {
  searchParams: Promise<{ logout?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return (
    <>
      <h2 className={styles.title}>Successfully logged in!</h2>

      <p className={styles.subtitle}>
        Your account has been authenticated successfully. Your dashboard is
        still under development.
      </p>
      {params.logout === "failed" && (
        <p role="alert" className="mb-3 text-sm text-destructive">
          Unable to log out. Please try again.
        </p>
      )}

      <form action={logout}>
        <button type="submit" className={styles.primary}>
          Log out
        </button>
      </form>
    </>
  );
}
