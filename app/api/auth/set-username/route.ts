import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/model/User";
import { clearSession, getSession } from "@/lib/auth";
import { isValidUserName } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userName } = await request.json();
    if (!userName) {
      return NextResponse.json({ error: "Username is required" }, { status: 400 });
    }

    if (!isValidUserName(userName)) {
      return NextResponse.json(
        {
          error:
            "Username must be 3-20 characters and contain only letters, numbers, or underscores",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(session.userId);
    if (!user) {
      await clearSession();
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.userName) {
      return NextResponse.json(
        { error: "Username is already set for this account" },
        { status: 400 }
      );
    }

    const trimmedUserName = userName.trim();
    const existingUserName = await User.findOne({ userName: trimmedUserName });
    if (existingUserName) {
      return NextResponse.json({ error: "Username is already taken" }, { status: 409 });
    }

    user.userName = trimmedUserName;
    await user.save();

    return NextResponse.json({
      message: "Username set successfully",
      user: {
        id: user._id.toString(),
        email: user.email,
        userName: user.userName,
        needsUserName: false,
      },
    });
  } catch (error) {
    console.error("Set username error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
