import { cookies } from "next/headers";
import { decrypt } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  // 1. Get the session
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session")?.value;
  
  // 2. Decrypt it
  const user = sessionToken ? await decrypt(sessionToken) : null;

  // 3. Security Check: If someone bypassed middleware, stop them here
  if (!user) {
    redirect("/login");
  }
 return (
    <div className="min-h-screen bg-slate-50/50 p-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-emerald-600 rounded-4xl p-10 text-white mb-10 relative overflow-hidden shadow-2xl shadow-emerald-200">
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-2">Welcome back, Dr. {user?.name}</h2>
            <p className="text-emerald-100 text-lg opacity-80">Track your vitals and medical orders in one place.</p>
          </div>
          <div className="absolute top-0 right-0 p-10 text-white opacity-10 text-9xl font-black">+</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Recent Orders Card */}
          <div className="col-span-2 bg-white p-8 rounded-4xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Recent Marketplace Orders</h3>
            <div className="space-y-4">
              <div className="flex justify-between p-4 bg-slate-50 rounded-2xl">
                <span>Omega-3 Fish Oil (x2)</span>
                <span className="font-bold text-emerald-600">Processing</span>
              </div>
              <div className="flex justify-between p-4 bg-slate-50 rounded-2xl">
                <span>Organic Quinoa 1kg</span>
                <span className="font-bold text-slate-400">Delivered</span>
              </div>
            </div>
          </div>

          {/* Health Score Card */}
          <div className="bg-white p-8 rounded-4xl border border-slate-100 flex flex-col items-center justify-center">
            <p className="text-slate-400 font-bold uppercase text-xs mb-4">Your Health Score</p>
            <div className="w-32 h-32 rounded-full border-8 border-emerald-500 flex items-center justify-center">
              <span className="text-4xl font-black text-slate-800">85</span>
            </div>
            <p className="mt-4 text-emerald-600 font-bold text-sm">Improved by 5%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
