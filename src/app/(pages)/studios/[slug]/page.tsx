import Link from "next/link"
import Image from "next/image"

interface StudioPageProps {
  params: {
    slug: string
  }
}

export default function StudioDetailPage({ params }: StudioPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4">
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

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Back to Studios */}
        <div className="mb-6">
          <Link href="/studios" className="text-green-600 hover:text-green-700 text-sm">
            ← Back to Studios
          </Link>
        </div>

        {/* Studio Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Healthy Living Nutrition</h1>
              <p className="text-gray-600 mb-4">Nutrition Clinic</p>

              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>100 North Policay</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Research</span>
                </div>
              </div>

              <p className="text-gray-700 mb-6">
                Professional nutrition counseling and wellness programs designed to help you achieve your health goals.
                Our certified nutritionists provide personalized meal plans and ongoing support.
              </p>

              <div className="flex gap-4">
                <Link href="/register">
                  <button className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                    Book Appointment
                  </button>
                </Link>
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                  Contact Studio
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-64 h-64 relative">
                <div className="w-full h-full bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src="/health.jpg?height=256&width=256"
                    alt="Healthy Living Nutrition"
                    width={256}
                    height={256}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          {/* <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-black mb-4">Services Offered</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Personalized Nutrition Plans</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Weight Management Programs</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Health Coaching</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Meal Planning</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-black mb-4">Contact Information</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>
                    <strong>Address:</strong> 100 North Policay
                  </p>
                  <p>
                    <strong>Phone:</strong> (555) 123-4567
                  </p>
                  <p>
                    <strong>Email:</strong> info@healthylivingnutrition.com
                  </p>
                  <p>
                    <strong>Hours:</strong> Mon-Fri 9AM-6PM
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </div>

        {/* Similar Studios */}
        {/* <div className="mt-8">
          <h2 className="text-xl font-semibold text-black mb-4">Similar Studios</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/studios/balanced-body-studio" className="block">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt="Balanced Body Studio"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black mb-1">Balanced Body Studio</h3>
                    <p className="text-sm text-gray-600">40 Applicney Drive</p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/studios/fresh-start-wellness" className="block">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt="Fresh Start Wellness"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black mb-1">Fresh Start Wellness</h3>
                    <p className="text-sm text-gray-600">10 Park Street</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  )
}
