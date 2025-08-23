import React from 'react';
import { Sun, Moon } from 'lucide-react';

function InterviewPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        <div className="flex space-x-6 text-sm text-gray-400">
          <a href="#" className="hover:text-white">Dashboard</a>
          <a href="#" className="hover:text-white">Interviews</a>
          <a href="#" className="hover:text-white">Questions</a>
          <a href="#" className="hover:text-white">Candidates</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-gray-400 hover:text-white">
            <Sun className="w-5 h-5" />
          </button>
          <img
            src="https://i.pravatar.cc/150?img=3"
            alt="avatar"
            className="w-8 h-8 rounded-full"
          />
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="px-6 py-4 text-sm text-gray-400">
        Interviews / <span className="text-white">Interview with Alex</span>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6">
        <h1 className="text-2xl font-semibold mb-6">Interview with Alex</h1>

        <section className="mb-6">
          <h2 className="text-lg font-medium mb-2">Question 1 of 3</h2>
          <p className="mb-4 text-gray-300">
            Implement a function to find the maximum value in an array of integers.
          </p>

          <textarea
            className="w-full h-56 bg-[#1e293b] border border-gray-700 text-white p-4 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Write your code here"
          ></textarea>

          <div className="mt-4 flex justify-end">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md">
              Submit
            </button>
          </div>
        </section>
      </main>
    </div>
  );
    

}

export default InterviewPage;