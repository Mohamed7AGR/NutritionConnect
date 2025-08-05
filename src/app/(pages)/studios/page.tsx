import Navbar from "@/app/_components/Navbar/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function StudiosPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar variant="simple" />

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="max-w-5xl w-full bg-white rounded-3xl shadow-lg p-8">
          {/* Search Bar */}
          <div className="flex gap-3 mb-8">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search for - studios"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Search
            </button>
          </div>

          <h1 className="text-2xl font-bold text-black mb-8">
            Register as Attendee
          </h1>

          <div className="space-y-4">
            {/* Healthy Living Nutrition */}
            <Link href="/studios/healthy-living-nutrition" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/health.jpg?height=64&width=64"
                      alt="Healthy Living Nutrition"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">
                      Healthy Living Nutrition
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>100 North Policay</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Research</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Balanced Body Studio */}
            <Link href="/studios/balanced-body-studio" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/health.jpg?height=64&width=64"
                      alt="Balanced Body Studio"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">
                      Balanced Body Studio
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>40 Applicney Drive</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Location</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Fresh Start Wellness */}
            <Link href="/studios/fresh-start-wellness" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/health.jpg?height=64&width=64"
                      alt="Fresh Start Wellness"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">
                      Fresh Start Wellness
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>10 Pank Street</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Location</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Wellness Way Clinic */}
            <Link href="/studios/wellness-way-clinic" className="block">
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/health.jpg?height=64&width=64"
                      alt="Wellness Way Clinic"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">
                      Wellness Way Clinic
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>30 Stoen Senior</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Location</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
    
  );
}
