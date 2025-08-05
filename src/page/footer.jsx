import { FaFacebook, FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Left: Brand */}
        <div className="text-lg font-semibold">
          © 2025 AI-Interviewer. All rights reserved.
        </div>

        {/* Middle: Quick Links */}
        <div className="flex space-x-6">
          <a href="#" className="hover:text-blue-400 transition">About</a>
          <a href="#" className="hover:text-blue-400 transition">Contact</a>
          <a href="#" className="hover:text-blue-400 transition">Privacy</a>
        </div>

        {/* Right: Social Icons */}
        <div className="flex space-x-4 text-xl">
          <a href="#" className="hover:text-blue-500 transition"><FaFacebook /></a>
          <a href="#" className="hover:text-sky-400 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-gray-400 transition"><FaGithub /></a>
          <a href="#" className="hover:text-blue-600 transition"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  );
}
