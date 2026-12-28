import Link from "next/link";
import styles from "../auth.module.css";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ flow?: string }>;
}) {
  const { flow } = await searchParams;

  const failed = flow === "failed";
  const recovery = flow === "recovery";

  return (
    <>
      <h1 className={styles.title}>
        {failed ? "Unable to verify email" : "Check your email"}
      </h1>

      <p className={styles.subtitle}>
        {failed
          ? "Your confirmation link may be invalid or expired."
          : recovery
            ? "If an account exists, you will receive a password reset link."
            : "If registration is available for your email address, you will receive a confirmation link."}
      </p>

      <p>
        {failed ? "Please try again." : "Check your inbox and spam folder."}
      </p>

      <p className={styles.bottom}>
        <Link href="/login" className={styles.link}>
          Back to login
        </Link>
      </p>
    </>
  );
}
