"use client";

import React from "react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex">
      {/* Sidebar Header Right Side */}
      <header className="w-48 bg-white shadow-md flex flex-col items-center py-8 space-y-6">
        <h1 className="text-2xl font-bold text-indigo-600">My Site</h1>
        <nav className="flex flex-col space-y-4 text-lg">
          <Link href="/" className="hover:text-indigo-500">
            Home
          </Link>
          <Link href="/contact" className="hover:text-indigo-500">
            Contact
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-center px-8 py-16">
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-5xl font-extrabold text-gray-800">
            Find Your Need
          </h2>
          <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 transition">
            Get Started
          </button>
          <p className="mt-8 text-gray-600 text-lg leading-relaxed">
            Welcome to our website! Here you can easily find what you need.  
            We provide the best resources, tools, and support to help you 
            achieve your goals. Explore and get started today!
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="need.jpg"
            alt="Sample"
            className="rounded-xl shadow-lg"
          />
        </div>
      </main>
    </div>
  );
};

export default HomePage;
