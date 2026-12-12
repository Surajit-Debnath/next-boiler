import Link from "next/link";

export default function AuthLayout({ children }: LayoutProps<"/auth">) {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="h-16 shrink-0 flex items-center justify-between px-8 bg-white border-b border-gray-200 shadow-sm">
        <Link href="/" className="text-2xl font-bold">
          PostApp
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/auth/signin"
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Sign in
          </Link>

          <Link
            href="/auth/signup"
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700"
          >
            Sign up
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
}