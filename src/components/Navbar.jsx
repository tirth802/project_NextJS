import { cookies } from "next/headers";
import { decrypt } from "@/lib/auth";
import Link from "next/link";

export default async function Navbar() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const user = token ? await decrypt(token) : null;

  return (
    <nav className="flex justify-between items-center px-10 py-5  border-b border-emerald-50 sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200 rotate-3 group-hover:rotate-0 transition-all">
          <span className="text-white text-2xl font-bold">+</span>
        </div>
        <span className="text-2xl font-black text-slate-800 tracking-tight">e<span className="text-emerald-600">Health</span></span>
      </Link>
      
      <div className="hidden md:flex gap-8 items-center font-semibold text-slate-600">
        <Link href="/medicine" className="hover:text-emerald-600">Pharmacy</Link>
        <Link href="/wellness" className="hover:text-emerald-600">Wellness</Link>
        <Link href="/nutrition" className="hover:text-emerald-600">Health Food</Link>
      </div>

      <div className="flex gap-5 items-center">
        {user ? (
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-lg">Dashboard</Link>
            <a href="/api/auth" className="text-red-500 text-sm hover:underline">Sign Out</a>
          </div>
        ) : (
          <Link href="/login" className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-bold hover:shadow-xl hover:shadow-emerald-200 transition-all">Join Platform</Link>
        )}
      </div>
    </nav>
  );
}
