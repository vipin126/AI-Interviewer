import React from 'react';
import { Sun } from 'lucide-react';
import Footer from './components/Footer'; // adjust the path if needed

 // adjust the path if needed





function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-[#0f172a] border-b border-gray-700 text-white">
      {/* Left navigation links */}
      <div className="flex space-x-6 text-sm text-gray-400">
        <a href="#" className="hover:text-white transition-colors duration-200">Dashboard</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Interviews</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Questions</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Candidates</a>
      </div>

      {/* Right side toggle and avatar */}
      <div className="flex items-center space-x-4">
        <button className="text-gray-400 hover:text-white transition-colors duration-200">
          <Sun className="w-5 h-5" />
        </button>
        <img
          src="https://i.pravatar.cc/150?img=3"
          alt="user avatar"
          className="w-8 h-8 rounded-full border border-gray-600 shadow-sm"
        />
      </div>
    </nav>
  );


}

