"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

type FeedbackProps = {
  kind: "login" | "recovery";
};

function FeedbackMessage({ kind }: FeedbackProps) {
  const searchParams = useSearchParams();

  if (kind === "login" && searchParams.get("reset") === "success") {
    return (
      <p
        role="status"
        className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-900"
      >
        Password successfully updated. Please log in again.
      </p>
    );
  }

  if (kind === "recovery" && searchParams.get("error") === "recovery") {
    return (
      <p
        role="alert"
        className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800"
      >
        Your recovery link is invalid or expired. Please request a new link.
      </p>
    );
  }

  return null;
}

export default function AuthFeedback({ kind }: FeedbackProps) {
  return (
    <Suspense fallback={null}>
      <FeedbackMessage kind={kind} />
    </Suspense>
  );
}
