// File: src/pages/Home.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Homepage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/interview");
  };

  useEffect(() => {
    console.log("Home component mounted");
  }, []);

  console.log("Rendering Home component");

  return (
    <div className="relative flex min-h-screen flex-col bg-[#14191f] text-white font-sans overflow-x-hidden">
      {/* HEADER */}
      {console.log("Rendering Header")}
      <header className="flex items-center justify-between border-b border-[#2a3441] px-10 py-3">
        <div className="flex items-center gap-4">
          <div className="w-4 h-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="text-lg font-bold">AI Assistant</h2>
        </div>
        <div className="flex gap-8 items-center">
          <nav className="flex gap-9">
            <a className="text-sm font-medium" href="#">Home</a>
            <a className="text-sm font-medium" href="#">Features</a>
            <a className="text-sm font-medium" href="#">Pricing</a>
            <a className="text-sm font-medium" href="#">Contact</a>
          </nav>
          <button onClick={handleStart} className="rounded-full h-10 px-4 bg-[#4e84ca] text-sm font-bold">Get Started</button>
          <div
            className="bg-cover bg-center rounded-full w-10 h-10"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAcMzeUFbQL5t0e3XPhfEf7tDnC02WNwyV9TtZ2G57NflijhclXqkO6HZt4q1j4tl_OGTAj-q7iUWclbHpk1VSmYCN3rJVR8PEy7vZnx_j2Y3QD-mlZkN8YG7MnYn4jbgTvPKcu0M2xZLWctyfCrRzDHTVLjCr9vsTqlk7IXQIUuRJJUggWFBAESdADeIFC5os2dNLoHnbfKEa0EptIUV9BNC6d6gEaxCv9u7Qs1k5T6dhy-PamFG_-bmQq5gnQ-hyEa0Z8QDCjX5Br")',
            }}
          ></div>
        </div>
      </header>

      {/* HERO SECTION */}
      {console.log("Rendering Hero Section")}
      <section
        className="flex flex-col items-center justify-center text-center gap-4 min-h-[480px] px-6 py-8 bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHsMa36e_o9A07sjD2nroZ55vTvDER32pUd0NU1dT3l-qjEVVXnViQrZE64ez27kUBiiPEqET0Ej5TUEuKR6U0kqlZnq35NHtGv3zenPqoGyrgubsTSHYIFoG8CrG8sSrycjLdJQb9I7djEut798OfuzoD20oQKhx_1-d2BzSdTw7q5DeaF_iIVkSHLwwcg3sUBqfFYJvATeLTi6T5Yu2dWj_yZsh3i4EeUmBJnbkBeq9s7h8hfvkP8ttkFyJTba-ZZ7oLiVbatsxe")',
        }}
      >
        <h1 className="text-4xl font-black">Unlock the Power of AI</h1>
        <p className="text-sm max-w-xl">
          Experience the future of artificial intelligence with our cutting-edge AI assistant. Seamlessly integrate AI into your daily life and work.
        </p>
        <button onClick={handleStart} className="rounded-full h-10 px-6 bg-[#4e84ca] font-bold mt-4">Get Started</button>
      </section>

      {/* CONTENT SECTIONS */}
      {console.log("Rendering Main Content")}
      <main className="flex flex-col gap-16 px-6 py-10 max-w-6xl mx-auto">
        {/* Features Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Key Features</h2>
          <p className="text-base mb-6">
            Our AI assistant offers a range of powerful features designed to enhance your productivity and creativity.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">⚙️</div>
              <h3 className="font-semibold text-lg">Intelligent Automation</h3>
              <p className="text-sm">Automate repetitive tasks and streamline your workflows with our intelligent automation capabilities.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">📊</div>
              <h3 className="font-semibold text-lg">Data-Driven Insights</h3>
              <p className="text-sm">Gain valuable insights from your data with our advanced analytics and reporting tools.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">🤝</div>
              <h3 className="font-semibold text-lg">Collaborative Workflows</h3>
              <p className="text-sm">Collaborate seamlessly with your team and clients using our integrated communication and project management features.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">🔒</div>
              <h3 className="font-semibold text-lg">Secure and Private</h3>
              <p className="text-sm">Rest assured that your data is safe and secure with our robust security measures and privacy controls.</p>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Use Cases</h2>
          <p className="text-base mb-6">
            Explore the diverse applications of our AI assistant across various industries and domains.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">📢</div>
              <h3 className="font-medium text-lg">Marketing and Sales</h3>
              <p className="text-sm">Generate compelling marketing copy, automate lead generation, and personalize customer interactions.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">💬</div>
              <h3 className="font-medium text-lg">Customer Support</h3>
              <p className="text-sm">Provide instant support to your customers with AI-powered chatbots and virtual assistants.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl">
              <div className="mb-2 text-2xl">🚀</div>
              <h3 className="font-medium text-lg">Product Development</h3>
              <p className="text-sm">Accelerate product development cycles, analyze market trends, and identify new opportunities.</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold">Ready to Transform Your Business?</h2>
          <p className="text-base max-w-2xl mx-auto">
            Join thousands of businesses already leveraging the power of AI. Start your free trial today!
          </p>
          <button onClick={handleStart} className="rounded-full h-10 px-6 bg-[#4e84ca] font-bold mt-4">Get Started</button>
        </div>
      </main>

      {/* FOOTER */}
      {console.log("Rendering Footer")}
      <footer className="text-center py-10 px-6 border-t border-[#2a3441]">
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <a href="#" className="text-[#9babbf]">Terms of Service</a>
          <a href="#" className="text-[#9babbf]">Privacy Policy</a>
          <a href="#" className="text-[#9babbf]">Contact Us</a>
        </div>
        <div className="flex justify-center gap-4 mb-4">
          <a href="#" className="text-[#9babbf]">Twitter</a>
          <a href="#" className="text-[#9babbf]">Facebook</a>
          <a href="#" className="text-[#9babbf]">Instagram</a>
        </div>
        <p className="text-[#9babbf]">© 2024 AI Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
}


