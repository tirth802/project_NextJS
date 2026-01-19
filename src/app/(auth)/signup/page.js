"use client";

import { useState } from "react";
import Link from "next/link";

function SignupPage() {
  // 1. State to manage form inputs
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 2. State to manage loading and messages
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 3. Send data to your API (src/app/api/auth/route.js)
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({...form,type:"signup"}),
      });

      // 4. Handle non-JSON or Error responses
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({
          error: "Server encountered an error. Check console.",
        }));
        alert(errorData.error);
        return;
      }

      // 5. Success
      const data = await res.json();
      alert("Success: " + data.message);
      
      // Optional: Reset form or redirect
      setForm({ name: "", email: "", password: "" });

    } catch (err) {
      console.error("Signup request failed:", err);
      alert("Network error. Is your server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSignup} className="flex flex-col gap-5">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              required
              className="w-full border border-gray-300 p-3 rounded-md text-black focus:ring-2 focus:ring-blue-500 outline-none"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              required
              className="w-full border border-gray-300 p-3 rounded-md text-black focus:ring-2 focus:ring-blue-500 outline-none"
              type="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              required
              className="w-full border border-gray-300 p-3 rounded-md text-black focus:ring-2 focus:ring-blue-500 outline-none"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className={`w-full p-3 rounded-md text-white font-semibold transition ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-md"
            }`}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline font-medium">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
export default SignupPage
