"use client";

import React from "react";
import Link from "next/link";

const ContactPage = () => {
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
            Contact Us
          </h2>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            We’d love to hear from you!  
            Fill out the form below or reach out directly using the details provided.  
            Our team will get back to you as soon as possible.
          </p>

          {/* Contact Form */}
          <form className="mt-8 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            ></textarea>
            <button className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>

        {/* Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Contact"
            className="rounded-xl shadow-lg"
          />
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
