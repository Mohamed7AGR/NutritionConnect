"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Navbar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-semibold text-black">
              NutritionConnect
            </Link>
            <nav className="flex space-x-8">
              <Link href="/" className="text-black hover:text-gray-600">
                Home
              </Link>
              <Link href="/account" className="text-black hover:text-gray-600">
                Account
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center min-h-[calc(100vh-5rem)] px-6">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-green-600 mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-black mb-2">Page Not Found</h2>
            <p className="text-gray-600 mb-8">
              Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or you
              entered the wrong URL.
            </p>
          </div>

          <div className="space-y-4">
            <Link href="/" className="block">
              <button className="w-full py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium">
                Go to Home
              </button>
            </Link>

            <Link href="/search" className="block">
              <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium">
                Search Studios
              </button>
            </Link>

            <button
              onClick={() => window.history.back()}
              className="w-full py-3 text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              Go Back
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">Need help? Try these popular pages:</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Link href="/register" className="text-sm text-green-600 hover:text-green-700">
                Register
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/login" className="text-sm text-green-600 hover:text-green-700">
                Login
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/studios" className="text-sm text-green-600 hover:text-green-700">
                Studios
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
