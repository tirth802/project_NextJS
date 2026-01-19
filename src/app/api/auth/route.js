import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password, type } = body;

    const client = await clientPromise;
    const db = client.db("my_fullstack_db");

    // 1. LOGIN LOGIC
    if (type === "login") {
      const user = await db.collection("users").findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "User not found!" }, { status: 404 });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return NextResponse.json({ error: "Invalid password!" }, { status: 401 });
      }

      return NextResponse.json({ 
        message: "Login successful!", 
        user: { name: user.name, email: user.email } 
      }, { status: 200 });
    }

    // 2. SIGN UP LOGIC
    if (type === "signup") {
      const existingUser = await db.collection("users").findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: "User already exists!" }, { status: 400 });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await db.collection("users").insertOne({
        name,
        email,
        password: hashedPassword,
        createdAt: new Date(),
      });

      return NextResponse.json({ message: "User Registered Successfully!" }, { status: 201 });
    }

    return NextResponse.json({ error: "Invalid request type" }, { status: 400 });

  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
