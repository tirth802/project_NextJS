"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Validation Logic
   const validateForm = () => {
    let newErrors = {};
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "login" }),
      });

      const data = await res.json(); // 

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
return(
   <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      
      {/* Background blurs - Hidden on small mobile to improve performance */}
      <div className="absolute top-[-10%] left-[-5%] w-500px h-500px bg-emerald-100/40 rounded-full blur-[120px] pointer-events-none hidden md:block"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-400px h-400px bg-blue-100/30 rounded-full blur-[100px] pointer-events-none hidden md:block"></div>

      {/* Main Container - max-w locks desktop size, w-full handles mobile */}
      <div className="w-md  sm:max-w-440px z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 rounded-xl">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-12  h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-2xl shadow-emerald-200/50 mb-4">
            +
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">eHealth</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Access your medical vault</p>
        </div>

        {/* The Responsive Card */}
        <div className="bg-white p-6 sm:p-10 rounded-24px sm:rounded-32px shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100">
          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email Identity</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl border-2 outline-none transition-all text-sm ${
                    errors.email ? "border-red-100 bg-red-50" : "border-slate-50 bg-slate-50 focus:bg-white focus:border-emerald-500"
                  }`}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Security Password</label>
                <Link href="/forgot-password">
                  <span className="text-[10px] font-bold text-emerald-600 hover:underline">Forgot?</span>
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl border-2 border-slate-50 bg-slate-50 outline-none focus:bg-white focus:border-emerald-500 transition-all text-sm"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-emerald-500">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Button */}
            <button
              disabled={loading}
              className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold text-base hover:bg-emerald-600 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Sign In"}
            </button>
          </form>

          {/* Secure Badge */}
          <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-center gap-2 text-slate-300">
            <ShieldCheck size={14} />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">End-to-End Encrypted</span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-slate-400 text-xs font-medium">
          New to eHealth? <Link href="/signup" className="text-emerald-600 font-bold hover:underline ml-1">Create Account</Link>
        </p>
      </div>
    </div>
  );


};

export default LoginPage;
