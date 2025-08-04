"use client";
import Navbar from "@/app/_components/Navbar/Navbar";
import { useState } from "react";

export default function RegisterPage() {
  const [activeTab, setActiveTab] = useState("studio");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar variant="simple" />

      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="max-w-5xl w-full bg-white rounded-3xl shadow-lg p-8">
          {/* Tabs */}
          <div className="mb-8">
            <div className="flex border-b items-center justify-center border-gray-200 mx-auto">
              <button
                onClick={() => setActiveTab("studio")}
                className={`py-3 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "studio"
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Register as Studio
              </button>
              <button
                onClick={() => setActiveTab("attendee")}
                className={`py-3 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "attendee"
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Register as Attendee
              </button>
              {/* <button
                onClick={() => setActiveTab("eligts")}
                className={`py-3 px-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "eligts"
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                Eligts
              </button> */}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "studio" && (
            <div className="max-w-lg mx-auto">
              {/* Left Column - Register as Studio */}
              <div className="">
                <h2 className="text-2xl font-bold text-black mb-8 text-center">
                  Register as Studio
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Studio Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-100   border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                      <option>Select a type</option>
                      <option>Nutrition Clinic</option>
                      <option>Wellness Studio</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-center w-full">
                    <label
                      htmlFor="dropzone-file"
                      className="flex flex-col items-center justify-center w-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100 "
                    >
                      <div className="flex flex-col items-center justify-center pt-2 pb-2">
                        <svg
                          className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 20 16"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                          />
                        </svg>
                        <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                          <span className="font-semibold"> Upload a logo</span>{" "}
                        </p>
                      </div>
                      <input
                        id="dropzone-file"
                        type="file"
                        className="hidden"
                      />
                    </label>
                  </div>

                  <button className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                    Register
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "attendee" && (
            <div className="max-w-lg mx-auto">
              <h2 className="text-2xl font-bold text-black mb-8 text-center">
                Register as Attendee
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 "
                    placeholder="cly or zip code"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-100 border-green-300 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  ></textarea>
                </div>

                <button className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Register
                </button>
              </div>
            </div>
          )}

          {/* {activeTab === "eligts" && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-10 h-10 text-green-600"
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
                <h2 className="text-2xl font-bold text-black mb-4">
                  Eligibility Requirements
                </h2>
                <div className="text-left space-y-4 bg-gray-100 border-green-300 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      Must be a licensed nutrition professional or certified
                      wellness coach
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      Have valid business registration and insurance
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      Minimum 2 years of experience in nutrition or wellness
                      field
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-gray-700">
                      Agree to platform terms and conditions
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab("studio")}
                  className="mt-6 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Continue to Registration
                </button>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}
