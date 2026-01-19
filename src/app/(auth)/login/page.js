
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import React from 'react'


const LoginPage = ()=> {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, type: "login" }), 
    });

    const data = await res.json();

    if (res.ok) {
      alert("Login Successful!");
      router.push("/dashboard"); // Redirect to dashboard
    } else {
      alert(data.error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-96 flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center text-black">Login</h2>
        <input 
          className="border p-2 rounded text-black"
          type="email" placeholder="Email" required
          onChange={(e) => setForm({...form, email: e.target.value})} 
        />
        <input 
          className="border p-2 rounded text-black"
          type="password" placeholder="Password" required
          onChange={(e) => setForm({...form, password: e.target.value})} 
        />
        <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Sign In
        </button>
      </form>
    </div>
  );
}
export default LoginPage