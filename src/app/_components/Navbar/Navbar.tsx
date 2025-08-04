"use client";
import Link from "next/link";
import Button from "../ui/Button";

interface NavbarProps {
  variant?: "default" | "search" | "simple";
}

export default function Navbar({ variant = "default" }: NavbarProps) {
  if (variant === "search") {
    return (
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <nav className="flex space-x-6">
                <Link
                  href="/search"
                  className="text-sm text-gray-700 hover:text-gray-900"
                >
                  Search
                </Link>
                <Link
                  href="/filter"
                  className="text-sm text-gray-700 hover:text-gray-900"
                >
                  Filter Users
                </Link>
                <Link
                  href="/service"
                  className="text-sm text-gray-700 hover:text-gray-900"
                >
                  Service
                </Link>
                <Link
                  href="/login"
                  className="text-sm text-gray-700 hover:text-gray-900"
                >
                  Login
                </Link>
              </nav>
            </div>
            <Button href="/register" size="sm">
              Begin
            </Button>
          </div>
        </div>
      </header>
    );
  }

  if (variant === "simple") {
    return (
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-lg font-medium text-black">
              NutritionConnect
            </Link>
            <nav className="flex space-x-8">
              <Link
                href="/"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Home
              </Link>
              <Link
                href="/account"
                className="text-sm text-gray-700 hover:text-gray-900"
              >
                Account
              </Link>
            </nav>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-lg font-medium text-black">
            NutritionConnect
          </Link>
          <nav className="flex space-x-8 items-center">
            <Link
              href="/"
              className="text-sm text-gray-700 hover:text-gray-900"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm text-gray-700 hover:text-gray-900"
            >
              About
            </Link>
            <Link href="/login">
              <button className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-md transition-colors">
                Login
              </button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
