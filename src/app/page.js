import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "Medicine", icon: "💊", desc: "Order prescriptions & OTC", color: "bg-blue-50" },
    { name: "Health Food", icon: "🥗", desc: "Organic & Nutritious diets", color: "bg-emerald-50" },
    { name: "Daily Wellness", icon: "🧘", desc: "Fitness & Yoga gear", color: "bg-purple-50" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-10 bg-linear-to-b from-emerald-50 to-white text-center">
        <h1 className="text-6xl font-black text-slate-900 mb-6 leading-tight">
          Everything for Your <br /> <span className="text-emerald-600 underline decoration-emerald-200">Health Journey</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
          From life-saving medicines to organic health foods. We provide everything you need to live better in 2026.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/signup" className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 shadow-2xl shadow-emerald-200">Shop Now</Link>
        </div>
      </section>

      {/* Product Categories */}
      <section className="max-w-6xl mx-auto py-16 px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <div key={i} className={`${cat.color} p-8 rounded-3xl border border-white hover:scale-105 transition-transform cursor-pointer`}>
            <span className="text-5xl mb-4 block">{cat.icon}</span>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">{cat.name}</h3>
            <p className="text-slate-500">{cat.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
