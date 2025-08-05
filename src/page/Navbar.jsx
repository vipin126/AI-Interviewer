import React from 'react';
import { Sun } from 'lucide-react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-[#0f172a] border-b border-gray-700 text-white">
      {/* Left side navigation links */}
      <div className="flex space-x-6 text-sm text-gray-400">
        <a href="#" className="hover:text-white transition">Dashboard</a>
        <a href="#" className="hover:text-white transition">Interviews</a>
        <a href="#" className="hover:text-white transition">Questions</a>
        <a href="#" className="hover:text-white transition">Candidates</a>
      </div>

      {/* Right side icon and avatar */}
      <div className="flex items-center space-x-4">
        <Sun className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
        <img
          src="https://i.pravatar.cc/150?img=3"
          alt="avatar"
          className="w-8 h-8 rounded-full border border-gray-600"
        />
      </div>
    </nav>
  );
}

export default Navbar;
