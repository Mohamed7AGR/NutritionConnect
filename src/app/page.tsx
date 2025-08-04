import Image from "next/image";
import Button from "@/app/_components/ui/Button";
import Navbar from "@/app/_components/Navbar/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen  bg-gray-100">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="max-w-5xl w-full bg-white rounded-3xl shadow-lg p-8">
          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h1 className="text-4xl font-bold text-black mb-6 leading-tight">
                Find the Right
                <br />
                Nutrition Support
                <br />
                <span className="text-green-600">Near You</span>
              </h1>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <input
                  type="text"
                  placeholder="Input Function"
                  className="flex-1 px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <select className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none cursor-pointer min-w-[140px]">
                  <option>All Types</option>
                  <option>Nutrition Clinic</option>
                  <option>Wellness Studio</option>
                </select>
                <Button href="/search" size="lg" className="w-full sm:w-auto">
                  Bintell
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-80 h-80 relative">
                <div className="w-full h-full bg-white rounded-full shadow-lg overflow-hidden">
                  <Image
                    src="/health.jpg?height=320&width=320"
                    alt="Healthy nutrition bowl"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-black mb-8">How It Works</h2>
          </div>

          <div className="bg-green-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">
                  Search for 
                </h3>
                <p className="text-sm text-gray-600">Studios or Clinics</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">
                  Register and Book
                </h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-black mb-2">
                  Improve Your Health
                </h3>
              </div>
            </div>
          </div>

          {/* Additional How It Works Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-black mb-8">How It Works</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-green-600 font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="font-medium text-black">Search for</h3>
                  <p className="text-sm text-gray-600">Studios or Clinics</p>
                </div>
              </div>

              <div className="flex-1 h-px bg-gray-200 mx-8"></div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-green-600 font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="font-medium text-black">Improve</h3>
                  <p className="text-sm text-gray-600">Your Health</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
