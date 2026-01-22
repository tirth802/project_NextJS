"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "login" }),
      });

      const data = await res.json(); // ✅ parse once

      if (!res.ok) {
        toast.error(data.error || "Login failed. Please try again.");
        return;
      }

      toast.success("Login Successful!");
      router.push("/dashboard"); // Redirect to dashboard
    } catch (err) {
      console.error("Login request failed:", err);
      toast.error("Network error. Please check your server.");
    } finally {
      setLoading(false);
    }
  };

   return (
    <div className="flex min-h-screen bg-white">
      {/* Left Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
             <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">+</div>
             <span className="text-xl font-black">eHealth</span>
          </div>
          <h1 className="text-4xl font-black text-slate-800 mb-2">Welcome Back</h1>
          <p className="text-slate-500 mb-8">Access your digital medical vault.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                required 
                type="email" 
                className="w-full border-2 border-slate-100 p-4 rounded-2xl focus:border-emerald-500 outline-none transition-all text-black" 
                placeholder="name@ehealth.com" 
                onChange={(e) => setForm({ ...form, email: e.target.value })} 
              />
            </div>
            <div>
              <label className=" text-sm font-bold text-slate-700 mb-2 flex justify-between">
                Password
                <span className="text-emerald-600 text-xs hover:underline cursor-pointer">Forgot?</span>
              </label>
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
              {loading ? "Verifying..." : "Sign In"}
            </button>
          </form>
          <p className="mt-8 text-center text-slate-500 font-medium">
            New to eHealth? <Link href="/signup" className="text-emerald-600 hover:underline">Create Account</Link>
          </p>
        </div>
      </div>

      {/* Right Side: Visual Section */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 items-center justify-center p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="max-w-md relative z-10">
          <span className="inline-block px-4 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold mb-6">Patient Privacy First</span>
          <h2 className="text-5xl font-black mb-6">Secured by JWT & MongoDB.</h2>
          <p className="text-slate-400 text-xl leading-relaxed">
            Your health records are encrypted and protected by industry-standard security protocols.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;