"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthField, AuthLayout } from "@/components/AuthForm";

export default function SetUsernamePage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/set-username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not set username");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Choose a username"
      subtitle="This is how others will see you in the chat room"
      footer="You can use letters, numbers, and underscores (3-20 characters)."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          label="Username"
          id="userName"
          type="text"
          value={userName}
          onChange={setUserName}
          placeholder="your_username"
          autoComplete="username"
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 h-11 rounded-lg bg-zinc-900 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {loading ? "Saving..." : "Continue to chat"}
        </button>
      </form>
    </AuthLayout>
  );
}
