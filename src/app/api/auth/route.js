import { createRestToken, decrypt, encrypt } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer"
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("BODY RESIVED BY API",body)
    const { name, email, password, type, newPassword ,token} = body;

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
      const session = await encrypt({ userId: user._id.toString(), email: user.email, name: user.name });
      const cookieStore = await cookies();
      cookieStore.set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: new Date(Date.now() + 2 * 60 * 60 * 1000),
        path: "/",
      });
      return NextResponse.json({ message: "Login successful!" }, { status: 200 });
    }

    // 2. SIGNUP LOGIC
    if (type === "signup") {
      const existingUser = await db.collection("users").findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: "User already exists!" }, { status: 400 });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.collection("users").insertOne({
        name, email, password: hashedPassword, createdAt: new Date(),
      });
      const session = await encrypt({ userId: result.insertedId.toString(), email, name });
      const cookieStore = await cookies();
      cookieStore.set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        expires: new Date(Date.now() + 2 * 60 * 60 * 1000),
        path: "/",
      });
      return NextResponse.json({ message: "User Registered Successfully!" }, { status: 201 });
    }

    // 3. FORGOT PASSWORD LOGIC
    if (type === "forgot-password") {
      const user = await db.collection("users").findOne({ email }); 
      if (!user) {
        return NextResponse.json({ error: "No Account found with this email" }, { status: 404 });
      }

      //Genrate Token:
      const resetToken = await createRestToken({email:user.email})
      const resetUrl = `http://localhost:3000/forgot-password?token=${resetToken}`

      // Gmail Transporter Setup
      const transporter =   nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        }
      })
      try {
        await transporter.sendMail({
           from: `"eHealth Security" <${process.env.EMAIL_USER}>`,
          to: email,
          subject: "Authorize Password Reset - eHealth",
          html: `
            <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #10b981;">Security Authorization</h2>
              <p>Please click the button below to reset your password. This link expires in 15 minutes:</p>
              <a href="${resetUrl}" style="background: #10b981; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
              <p style="color: #666; font-size: 12px; margin-top: 20px;">If you did not request this, please ignore this email.</p>
            </div>`
        })
        return NextResponse.json({ message: "Authorization link sent to your email!" });
      } catch (mailError) {
        console.error("Mail Error:",mailError)
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
      }
    
    }

    // 4. RESET PASSWORD LOGIC
    
    if (type === "reset-password") {
      // const { token, newPassword } = body;
      // Check if data is missing
      if (!token || !newPassword) {
        return NextResponse.json({ error: "Missing token or password" }, { status: 400 });
      }
      // Verify the link hasn't expired or been tampered with
      const decoded =await decrypt(token)
      if(!decoded){
        return NextResponse.json({error:"Invalid or Expired Security Link"})
      }
       if ( newPassword.length < 6) {
    return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const emailString= typeof decoded.email === 'object' ?  decoded.email.email : decoded.email
      const result = await db.collection("users").updateOne(
        { email: emailString.trim() },
        { $set: { password: hashedPassword } }
      );
      if (result.modifiedCount === 0) {
        return NextResponse.json({ error: "Failed to update password" }, { status: 400 });
      }
      return NextResponse.json({ message: "Password updated successfully!" });
    }

    return NextResponse.json({ error: `Invalid request type:${type}`}, { status: 400 });

  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 5. LOGOUT LOGIC
export async function GET() {
  try {
    const cookieStore = await cookies();
    cookieStore.set("session", "", { expires: new Date(0), path: "/" });
    return NextResponse.redirect(new URL("/login", "http://localhost:3000"));
  } catch (error) {
    console.error("Logout Error:", error);
    return NextResponse.json({ error: "Logout failed" }, { status: 500 });
  }
}
