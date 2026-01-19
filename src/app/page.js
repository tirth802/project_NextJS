import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">Welcome to 2026 Full Stack</h1>
      <div className="flex gap-4 mt-6">
        <Link href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded">Sign Up</Link>
        <Link href="/login" className="border px-4 py-2 rounded">Login</Link>
      </div>
    </div>
  );
}
