import Footer from './page/footer';


export default function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white px-6 py-4">
      {/* Navbar */}
      <nav className="flex items-center justify-between py-4 border-b border-white/10">
        <div className="text-lg font-semibold tracking-wide">CodeInterview</div>
        <div className="flex space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-gray-300">Dashboard</a>
          <a href="#" className="hover:text-gray-300">Interviews</a>
          <a href="#" className="hover:text-gray-300">Questions</a>
          <a href="#" className="hover:text-gray-300">Candidates</a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10">
            🔔
          </button>
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-sm font-bold">
            👤
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="mt-6 text-sm text-gray-400">
        <span className="text-blue-400">Interviews</span> / Interview with Alex
      </div>

      {/* Content */}
      <div className="mt-6 space-y-4">
        <h1 className="text-2xl font-semibold">Interview with Alex</h1>
        <p className="font-medium">Question 1 of 3</p>
        <p className="text-gray-300">
          Implement a function to find the maximum value in an array of integers.
        </p>

        <textarea
          rows="6"
          placeholder="Write your code here"
          className="w-full max-w-xl bg-white/5 text-white p-4 rounded-lg border border-white/10 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>

        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-all">
          Submit
        </button>
      </div>
    </div>
  );
}




