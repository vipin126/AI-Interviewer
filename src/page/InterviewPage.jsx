import React, { useState } from "react";
import { Sun } from "lucide-react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import axios from "axios";

function InterviewPage() {
  const [code, setCode] = useState(`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    setLoading(true);
    setOutput("");

    try {
      const submission = await axios.post(
        "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
        {
          source_code: code,
          language_id: 54 // C++ (GCC 9.2.0)
        },
        {
          headers: {
            "X-RapidAPI-Key": "e30d314b26mshee039601a9983ffp1af108jsn647aaa74268a", // Replace with your key
            "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
            "Content-Type": "application/json"
          }
        }
      );

      setOutput(
        submission.data.stdout ||
        submission.data.compile_output ||
        submission.data.stderr ||
        "No output"
      );
    } catch (error) {
      console.error(error);
      setOutput("Error running code");
    } finally {
      setLoading(false);
    }
  };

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

        {/* Question Section */}
        <section className="mb-6">
          <h2 className="text-lg font-medium mb-2">Question 1 of 3</h2>
          <p className="mb-4 text-gray-300">
            Implement a function to find the maximum value in an array of integers.
          </p>

          {/* CodeMirror Editor for C++ */}
          <CodeMirror
            value={code}
            height="300px"
            theme="dark"
            extensions={[cpp()]}
            onChange={(value) => setCode(value)}
          />

          <div className="mt-4 flex justify-end gap-4">
            <button
              onClick={runCode}
              disabled={loading}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
            >
              {loading ? "Running..." : "Run Code"}
            </button>
          </div>

          {/* Output Section */}
          <div className="mt-4 p-4 bg-gray-800 rounded">
            <h3 className="font-semibold mb-2">Output:</h3>
            <pre>{output}</pre>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InterviewPage;
