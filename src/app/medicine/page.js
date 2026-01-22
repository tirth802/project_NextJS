export default function MarketplacePage() {
  const products = [
    { id: 1, name: "Premium Multivitamins", price: "$24.99", cat: "Supplements", icon: "🧪" },
    { id: 2, name: "Organic Chia Seeds", price: "$12.50", cat: "Food", icon: "🌾" },
    { id: 3, name: "Blood Pressure Monitor", price: "$45.00", cat: "Tools", icon: "⌚" },
    { id: 4, name: "Herbal Green Tea", price: "$15.99", cat: "Nutrition", icon: "🍵" },
  ];

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-black text-slate-800 mb-8">Featured Health Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group">
              <div className="h-40 bg-slate-50 rounded-2xl flex items-center justify-center text-6xl mb-4 group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <p className="text-xs font-bold text-emerald-600 uppercase mb-1">{p.cat}</p>
              <h4 className="text-lg font-bold text-slate-800 mb-2">{p.name}</h4>
              <div className="flex justify-between items-center">
                <span className="text-xl font-black text-slate-900">{p.price}</span>
                <button className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700">
                  Add +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
