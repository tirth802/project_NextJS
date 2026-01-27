"use client";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import toast from "react-hot-toast";

const ForgotPasswordForm = () => {
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const handleAction = async (e) => {
        e.preventDefault();
        const type = token ? "reset-password" : "forgot-password";
        const payload = token ? { token, newPassword, type } : { email, type };
        const id = toast.loading("Processing...");

        const res = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        console.log("SERVER ERROR DETAIL:", data); 
        toast.dismiss(id);
        if (res.ok) {
            toast.success(data.message);
            if (token) setTimeout(() => window.location.href = "/login", 2000);
        } else toast.error(data.error);
    };

    return (
        <div className="bg-slate-900 min-h-screen flex items-center justify-center p-4">
            <form onSubmit={handleAction} className="bg-slate-800/50 p-10 rounded-[2.5rem] w-full max-w-md border border-slate-700 shadow-2xl">
                <h1 className="text-2xl font-bold text-white mb-6">{token ? "Set New Key" : "Security Check"}</h1>
                {!token ? (
                    <input className="w-full p-4 rounded-xl bg-slate-900 text-white border border-slate-700 mb-4 outline-none focus:border-emerald-500" placeholder="Registered Email" type="email" required onChange={e => setEmail(e.target.value)} />
                ) : (
                    <input className="w-full p-4 rounded-xl bg-slate-900 text-white border border-slate-700 mb-4 outline-none focus:border-emerald-500" placeholder="New Password" type="password" required onChange={e => setNewPassword(e.target.value)} />
                )}
                <button type="submit" className="w-full bg-emerald-500 text-slate-900 p-4 rounded-xl font-black hover:bg-emerald-400 transition-all">
                    {token ? "Update Password" : "Send Reset Link"}
                </button>
            </form>
        </div>
    );
};

export default function ForgotPassword() {
    return <Suspense fallback={<div className="text-white">Loading...</div>}><ForgotPasswordForm /></Suspense>;
}
