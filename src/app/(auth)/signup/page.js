"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input/input";

function SignupPage() {
  // State to manage form inputs
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    birthDate: "",
    createdAt: new Date(),
  });

  // State to manage loading
  const [loading, setLoading] = useState(false);

  // 2026 Standard Validation Logic
  const validateForm = () => {
    if (form.name.length < 3) return "Name must be at least 3 characters";
    if (!form.contact || !isValidPhoneNumber(form.contact))
      return "Enter a valid phone number for your country";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";

    // Check if user is at least 12 years old (Medical standard)
    const birthYear = new Date(form.birthDate).getFullYear();
    const currentYear = new Date().getFullYear();
    if (currentYear - birthYear < 12)
      return "You must be at least 12 years old";

    return null;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }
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

      toast.success("Profile Created !");
      window.location.href = "/login";

      // Reset form
      setForm({
        name: "",
        email: "",
        password: "",
        contact: "",
        birthDate: "",
        createdAt: new Date(),
      });
    } catch (err) {
      console.error("Signup request failed:", err);
      toast.error("Network error. Is your server running?");
    } finally {
      setLoading(false);
    }
  };
  return (
    /* Outer Container: Centers form on all screens and adds padding for mobile edges */
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 md:p-12">
      {/* Card: Width is 100% on mobile, but stops growing at 448px (max-w-md) on desktop */}
      <div className="w-full max-w-md bg-white rounded-2rem shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-slate-100">
        {/* Logo and Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#10b981] rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl font-bold mx-auto mb-4 shadow-lg shadow-emerald-200">
            +
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
            Join eHealth
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 font-medium">
            Create your secure 2026 health profile
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4 sm:space-y-5">
          {/* Field 1: Full Name */}
          <div className="flex flex-col">
            <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5">
              Full Name
            </label>
            <input
              className="w-full px-4 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all text-slate-700 placeholder:text-slate-300 text-sm sm:text-base"
              required
              placeholder="Dr. John Smith"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* Field 2: Contact Number */}
          <div className="flex flex-col">
            <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5">
              Contact Number
            </label>
            <PhoneInput
              defaultCountry="IN"
              value={form.contact}
              onChange={(value) =>
                setForm((prev) => ({ ...prev, contact: value }))
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-emerald-500 transition-all"
            />
          </div>

          {/* Field 3: Date of Birth */}
          <div className="flex flex-col">
            <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5">
              Date of Birth
            </label>
            <input
              className="w-full px-4 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all text-slate-700 text-sm sm:text-base"
              type="date"
              required
              value={form.birthDate}
              onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
            />
          </div>

          {/* Field 4: Email Identity */}
          <div className="flex flex-col">
            <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5">
              Email Identity
            </label>
            <input
              className="w-full px-4 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all text-slate-700 placeholder:text-slate-300 text-sm sm:text-base"
              type="email"
              required
              value={form.email}
              placeholder="name@ehealth.com"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Field 5: Security Password */}
          <div className="flex flex-col">
            <label className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1.5">
              Security Password
            </label>
            <input
              className="w-full px-4 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all text-slate-700 placeholder:text-slate-300 text-sm sm:text-base"
              type="password"
              required
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-100 transition-all active:scale-[0.98] disabled:opacity-50 mt-4 text-sm sm:text-base"
          >
            {loading ? "Establishing Vault..." : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-8 text-slate-400 text-xs sm:text-sm font-medium">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-emerald-600 font-bold hover:text-emerald-700 ml-1"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
