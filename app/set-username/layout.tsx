import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import User from "@/model/User";

export default async function SetUsernameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  await connectDB();
  const user = await User.findById(session.userId).select("userName");

  if (user?.userName) {
    redirect("/");
  }

  return children;
}
