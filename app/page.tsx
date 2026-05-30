import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import User from "@/model/User";
import LogoutButton from "@/components/LogoutButton";

export default async function HomePage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  await connectDB();
  const user = await User.findById(session.userId).select("-password");

  if (!user) {
    redirect("/login");
  }

  if (!user.userName) {
    redirect("/set-username");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Chat Room</h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Signed in as <span className="font-medium text-zinc-900 dark:text-zinc-100">{user.userName}</span>
            </p>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="w-full rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Welcome, {user.userName}!
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Your account is ready. You can build the chat features here next.
          </p>
          <div className="mt-8 rounded-xl bg-zinc-50 p-4 text-left text-sm text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <p>
              <span className="font-medium">Email:</span> {user.email}
            </p>
            <p className="mt-2">
              <span className="font-medium">Username:</span> {user.userName}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
