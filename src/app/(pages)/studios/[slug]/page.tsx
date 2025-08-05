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

               </div>

        
      </div>
    </div>
  )
}
