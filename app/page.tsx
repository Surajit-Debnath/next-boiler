import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center bg-white p-12 rounded-2xl shadow-lg">

        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Todo Application
        </h1>

        <p className="text-gray-500 text-lg mb-8">
          Organize your tasks and stay productive.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/signin"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </main>
  );
}