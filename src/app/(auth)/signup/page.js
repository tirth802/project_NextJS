"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

function SignupPage() {
  // State to manage form inputs
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // State to manage loading
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, type: "signup" }),
      });

      const data = await res.json();  

      if (!res.ok) {
        toast.error(data.error || "Server error. Please try again.");
        return;
      }

      toast.success("Success: " + data.message);
      window.location.href = "/login";

      // Reset form
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      console.error("Signup request failed:", err);
      toast.error("Network error. Is your server running?");
    } finally {
      setLoading(false);
    }
  };

   return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side: Illustration & Branding */}
      <div className="hidden lg:flex w-1/2 bg-emerald-600 items-center justify-center p-12 text-white">
        <div className="max-w-md">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl mb-8">+</div>
          <h2 className="text-5xl font-black mb-6">Join the Future of Healthcare.</h2>
          <p className="text-emerald-100 text-xl leading-relaxed">
            Manage your prescriptions, track vitals, and order health foods in 2026 most secure vault.
          </p>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">+</div>
            <span className="text-xl font-black">eHealth</span>
          </div>
          <h1 className="text-4xl font-black text-slate-800 mb-2">Create Account</h1>
          <p className="text-slate-500 mb-8">Start your personalized health journey today.</p>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input 
                required 
                className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-emerald-500 outline-none transition-all text-black" 
                placeholder="Enter your name" 
                onChange={(e) => setForm({ ...form, name: e.target.value })} 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                required 
                type="email" 
                className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-emerald-500 outline-none transition-all text-black" 
                placeholder="email@ehealth.com" 
                onChange={(e) => setForm({ ...form, email: e.target.value })} 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <input 
                required 
                type="password" 
                className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-emerald-500 outline-none transition-all text-black" 
                placeholder="••••••••" 
                onChange={(e) => setForm({ ...form, password: e.target.value })} 
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-emerald-600 text-white p-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all active:scale-95"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
          <p className="mt-8 text-center text-slate-500 font-medium">
            Already a patient? <Link href="/login" className="text-emerald-600 hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;