import { encrypt } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";



export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password, type } = body;

    const client = await clientPromise;
    const db = client.db("my_fullstack_db");

    // LOGIN LOGIC
    if (type === "login") {
      const user = await db.collection("users").findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "User not found!" }, { status: 404 });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return NextResponse.json({ error: "Invalid password!" }, { status: 401 });
      }

      // Create JWT token
      const session = await encrypt({ userId: user._id.toString(), email: user.email });

      // Set secure cookie
      const cookieStore = await cookies();
      cookieStore.set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
        path: "/",
      });

      return NextResponse.json(
        { message: "Login successful!", user: { name: user.name, email: user.email } },
        { status: 200 }
      );
    }

    // SIGNUP LOGIC
    if (type === "signup") {
      const existingUser = await db.collection("users").findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: "User already exists!" }, { status: 400 });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.collection("users").insertOne({
        name,
        email,
        password: hashedPassword,
        createdAt: new Date(),
      });

      // Optional: create session immediately after signup
      const session = await encrypt({ userId: result.insertedId, email });

      const cookieStore = await cookies();
      cookieStore.set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
        path: "/",
      });

      return NextResponse.json(
        { message: "User Registered Successfully!" },
        { status: 201 }
      );
    }

    // Invalid request type
    return NextResponse.json({ error: "Invalid request type" }, { status: 400 });
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// --- LogOut Logic

export async function GET() {
  try {
    const cookieStore = await cookies();
    
    // Clear the session cookie
    cookieStore.set("session", "", { 
      expires: new Date(0), 
      path: "/" 
    });

    // Clean Redirect for 2026
    return NextResponse.redirect(new URL("/login", "http://localhost:3000"));
    
  } catch (error) {
    console.error("Logout Error:", error);
    return NextResponse.json({ error: "Logout failed" }, { status: 500 });
  }
}