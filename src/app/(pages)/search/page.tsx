import Image from "next/image";
import Navbar from "../../_components/Navbar/Navbar";

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar variant="search" />

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="max-w-6xl w-full bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-black mb-6">
            Search ro Stor sites
          </h1>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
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
              <input
                type="text"
                placeholder="Brotar Creation"
                className="pl-10 pr-4 py-3 w-full bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* Types */}
                <div>
                  <h3 className="font-semibold text-black mb-4">Types</h3>
                  <div className="space-y-3">
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">Clinic</span>
                    </label>
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        Wellness
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        Wishers Coder
                      </span>
                    </label>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <h3 className="font-semibold text-black mb-4">Services</h3>
                  <div className="space-y-3">
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        Rain Funo
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        Coourpting
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                      />
                      <span className="ml-3 text-sm text-gray-700">
                        Illness
                      </span>
                    </label>
                  </div>
                </div>

                {/* Services 2 */}
                <div>
                  <h3 className="font-semibold text-black mb-4">Services</h3>
                  <div className="space-y-2">
                    <div className="text-sm text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                      Addresses
                    </div>
                    <div className="text-sm text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                      Consulting
                    </div>
                    <div className="text-sm text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                      Fitness
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-black">
                  Nort for Studios
                </h2>
                <div className="text-sm text-gray-600">Sort typi</div>
              </div>

              <div className="space-y-4">
                {/* Nutrition Clinic */}
                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-green-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src="/health.jpg?height=80&width=80"
                        alt="Nutrition Clinic"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-black mb-1">
                        Nutrition Clinic
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Altcaratterrare
                      </p>
                      <p className="text-sm text-gray-500">
                        altro mom suntegment accounting to toleuty tonugtut.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Balance Wellness Studio */}
                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-green-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src="/health.jpg?height=80&width=80"
                        alt="Balance Wellness Studio"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-black mb-1">
                        Balance Wellness Studio
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        A Hanonauthors
                      </p>
                      <p className="text-sm text-gray-500">
                        altro meat esenting and earning for to toleuty tonugtut.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Vitality Nutrition Clinic */}
                <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-green-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src="/health.jpg?height=80&width=80"
                        alt="Vitality Nutrition Clinic"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-black mb-1">
                        Vitality Nutrition Clinic
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Abdr Breadthener
                      </p>
                      <p className="text-sm text-gray-500">
                        altrocom esenting and earning for to toleuty tonugtut.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
