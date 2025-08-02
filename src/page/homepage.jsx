import React from 'react';

function App() {
  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[#14191f] dark group/design-root overflow-x-hidden" style={{ fontFamily: '"Space Grotesk", "Noto Sans", sans-serif' }}>
      <div className="layout-container flex h-full grow flex-col">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#2a3441] px-10 py-3">
          <div className="flex items-center gap-4 text-white">
            <div className="size-4">
              <svg viewBox="0 0 48 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">AI Assistant</h2>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <div className="flex items-center gap-9">
              <a className="text-white text-sm font-medium leading-normal" href="#">Home</a>
              <a className="text-white text-sm font-medium leading-normal" href="#">Features</a>
              <a className="text-white text-sm font-medium leading-normal" href="#">Pricing</a>
              <a className="text-white text-sm font-medium leading-normal" href="#">Contact</a>
            </div>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-[#4e84ca] text-white text-sm font-bold leading-normal tracking-[0.015em]">
              <span className="truncate">Get Started</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAcMzeUFbQL5t0e3XPhfEf7tDnC02WNwyV9TtZ2G57NflijhclXqkO6HZt4q1j4tl_OGTAj-q7iUWclbHpk1VSmYCN3rJVR8PEy7vZnx_j2Y3QD-mlZkN8YG7MnYn4jbgTvPKcu0M2xZLWctyfCrRzDHTVLjCr9vsTqlk7IXQIUuRJJUggWFBAESdADeIFC5os2dNLoHnbfKEa0EptIUV9BNC6d6gEaxCv9u7Qs1k5T6dhy-PamFG_-bmQq5gnQ-hyEa0Z8QDCjX5Br")' }}></div>
          </div>
        </header>
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <div className="@container">
              <div className="@[480px]:p-4">
                <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHsMa36e_o9A07sjD2nroZ55vTvDER32pUd0NU1dT3l-qjEVVXnViQrZE64ez27kUBiiPEqET0Ej5TUEuKR6U0kqlZnq35NHtGv3zenPqoGyrgubsTSHYIFoG8CrG8sSrycjLdJQb9I7djEut798OfuzoD20oQKhx_1-d2BzSdTw7q5DeaF_iIVkSHLwwcg3sUBqfFYJvATeLTi6T5Yu2dWj_yZsh3i4EeUmBJnbkBeq9s7h8hfvkP8ttkFyJTba-ZZ7oLiVbatsxe")' }}>
                  <div className="flex flex-col gap-2 text-center">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">Unlock the Power of AI</h1>
                    <h2 className="text-white text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">Experience the future of artificial intelligence with our cutting-edge AI assistant. Seamlessly integrate AI into your daily life and work.</h2>
                  </div>
                  <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#4e84ca] text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                    <span className="truncate">Get Started</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-10 px-4 py-10 @container">
              <div className="flex flex-col gap-4">
                <h1 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">Key Features</h1>
                <p className="text-white text-base font-normal leading-normal max-w-[720px]">Our AI assistant offers a range of powerful features designed to enhance your productivity and creativity.</p>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-0">
                <div className="flex flex-1 gap-3 rounded-lg border border-[#3c4a5d] bg-[#1e252f] p-4 flex-col">
                  <div className="text-white" data-icon="MagicWand" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M48,64a8,8,0,0,1,8-8H72V40a8,8,0,0,1,16,0V56h16a8,8,0,0,1,0,16H88V88a8,8,0,0,1-16,0V72H56A8,8,0,0,1,48,64ZM184,192h-8v-8a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16Zm56-48H224V128a8,8,0,0,0-16,0v16H192a8,8,0,0,0,0,16h16v16a8,8,0,0,0,16,0V160h16a8,8,0,0,0,0-16ZM219.31,80,80,219.31a16,16,0,0,1-22.62,0L36.68,198.63a16,16,0,0,1,0-22.63L176,36.69a16,16,0,0,1,22.63,0l20.68,20.68A16,16,0,0,1,219.31,80Zm-54.63,32L144,91.31l-96,96L68.68,208ZM208,68.69,187.31,48l-32,32L176,100.69Z"></path>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">Intelligent Automation</h2>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Automate repetitive tasks and streamline your workflows with our intelligent automation capabilities.</p>
                  </div>
                </div>
                <div className="flex flex-1 gap-3 rounded-lg border border-[#3c4a5d] bg-[#1e252f] p-4 flex-col">
                  <div className="text-white" data-icon="PresentationChart" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176ZM104,120v24a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32-16v40a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32-16v56a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z"></path>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">Data-Driven Insights</h2>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Gain valuable insights from your data with our advanced analytics and reporting tools.</p>
                  </div>
                </div>
                <div className="flex flex-1 gap-3 rounded-lg border border-[#3c4a5d] bg-[#1e252f] p-4 flex-col">
                  <div className="text-white" data-icon="Users" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"></path>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">Collaborative Workflows</h2>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Collaborate seamlessly with your team and clients using our integrated communication and project management features.</p>
                  </div>
                </div>
                <div className="flex flex-1 gap-3 rounded-lg border border-[#3c4a5d] bg-[#1e252f] p-4 flex-col">
                  <div className="text-white" data-icon="ShieldCheck" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M208,40H48A16,16,0,0,0,32,56v58.78c0,89.61,75.82,119.34,91,124.39a15.53,15.53,0,0,0,10,0c15.2-5.05,91-34.78,91-124.39V56A16,16,0,0,0,208,40Zm0,74.79c0,78.42-66.35,104.62-80,109.18-13.53-4.51-80-30.69-80-109.18V56H208ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.68l50.34-50.34a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"></path>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">Secure and Private</h2>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Rest assured that your data is safe and secure with our robust security measures and privacy controls.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-10 px-4 py-10 @container">
              <div className="flex flex-col gap-4">
                <h1 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">Use Cases</h1>
                <p className="text-white text-base font-normal leading-normal max-w-[720px]">Explore the diverse applications of our AI assistant across various industries and domains.</p>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3">
                <div className="flex flex-col gap-3 pb-3">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCq4F5VhXjckz-JA4y_trTdW5pk3x1G3tXIaoz7ymdxvnbqkEKwI6ffXzEoOGSVqUef4u2T5ztieWyGa0TOM_ePz-IKd4--ZqQAM2VFsWJtc0SUHEojjHeaRAb9ysDPg9sENntL4NfFSEft8pnSi2BxNr1T8MFIxpq5t7_5PNlGv99DJ5UfbUi6svqQvL79eUREyV7Xy8QH2ebYRXriEg1RzoZXmN1GDlv6GuXe9hOeca6djjIuUFbJC73UyFX1Ew1yipEDyH0G3z3g")' }}></div>
                  <div>
                    <p className="text-white text-base font-medium leading-normal">Marketing and Sales</p>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Generate compelling marketing copy, automate lead generation, and personalize customer interactions.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 pb-3">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbuOou6gRF-fzrHKsImjbeTEmrvjj7N5QAxhKGSFQP1hQQrSM0pgZTaRrCquHQFo1B9RiqIW_DJzz6n8sdB0S7ylftvvXOZ81TNXoV4CrJhlp4l2CAnah-oFhdZReLqJ9lhs1wTTVLQW4HbYGlqj49bN4UyKBPBDl6xLnMLcyuOWD_x58f8M8pTUa1tRkrYbs3lPGtGHWZDwfJHxqGZqbnffyaqiwa8jKgGCEGmd9UrkTsBqdGGC2ZXq-MOk3GkbVsJe7eaQ4ggyoL")' }}></div>
                  <div>
                    <p className="text-white text-base font-medium leading-normal">Customer Support</p>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Provide instant support to your customers with AI-powered chatbots and virtual assistants.</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 pb-3">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCKsU5tHTAalY3lpugZNht0oOuimZiQVTTph64xQYJiprYjlPqvCsRnfiTjRHTUlOnn4GtuEj9EDHwYqQqg1dUTxl-cvHyoS9zoDJ83N2tfaVDK9sF_w6sn0lhrpKUqJUUjHSxPdNWEbwkKwT6Jp7U1wCXn0enUHvrGigAiKw6ROG0uonDEZeNEHTU7IyiBXdcNcRkBosWLbN7HDhxBPwMBdH9wPhk-lnuqw5vp2_nvtRImHEzGLbq9i26XWAvJnAGn-QNv5j0ac2H2")' }}></div>
                  <div>
                    <p className="text-white text-base font-medium leading-normal">Product Development</p>
                    <p className="text-[#9babbf] text-sm font-normal leading-normal">Accelerate product development cycles, analyze market trends, and identify new opportunities.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="@container">
              <div className="flex flex-col justify-end gap-6 px-4 py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20">
                <div className="flex flex-col gap-2 text-center">
                  <h1 className="text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">Ready to Transform Your Business?</h1>
                  <p className="text-white text-base font-normal leading-normal max-w-[720px]">Join thousands of businesses already leveraging the power of AI. Start your free trial today!</p>
                </div>
                <div className="flex flex-1 justify-center">
                  <div className="flex justify-center">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#4e84ca] text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] grow">
                      <span className="truncate">Get Started</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="flex justify-center">
          <div className="flex max-w-[960px] flex-1 flex-col">
            <footer className="flex flex-col gap-6 px-5 py-10 text-center @container">
              <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
                <a className="text-[#9babbf] text-base font-normal leading-normal min-w-40" href="#">Terms of Service</a>
                <a className="text-[#9babbf] text-base font-normal leading-normal min-w-40" href="#">Privacy Policy</a>
                <a className="text-[#9babbf] text-base font-normal leading-normal min-w-40" href="#">Contact Us</a>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#">
                  <div className="text-[#9babbf]" data-icon="TwitterLogo" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M247.39,68.94A8,8,0,0,0,240,64H209.57A48.66,48.66,0,0,0,168.1,40a46.91,46.91,0,0,0-33.75,13.7A47.9,47.9,0,0,0,120,88v6.09C79.74,83.47,46.81,50.72,46.46,50.37a8,8,0,0,0-13.65,4.92c-4.31,47.79,9.57,79.77,22,98.18a110.93,110.93,0,0,0,21.88,24.2c-15.23,17.53-39.21,26.74-39.47,26.84a8,8,0,0,0-3.85,11.93c.75,1.12,3.75,5.05,11.08,8.72C53.51,229.7,65.48,232,80,232c70.67,0,129.72-54.42,135.75-124.44l29.91-29.9A8,8,0,0,0,247.39,68.94Zm-45,29.41a8,8,0,0,0-2.32,5.14C196,166.58,143.28,216,80,216c-10.56,0-18-1.4-23.22-3.08,11.51-6.25,27.56-17,37.88-32.48A8,8,0,0,0,92,169.08c-.47-.27-43.91-26.34-44-96,16,13,45.25,33.17,78.67,38.79A8,8,0,0,0,136,104V88a32,32,0,0,1,9.6-22.92A30.94,30.94,0,0,1,167.9,56c12.66.16,24.49,7.88,29.44,19.21A8,8,0,0,0,204.67,80h16Z"></path>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div className="text-[#9babbf]" data-icon="FacebookLogo" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z"></path>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div className="text-[#9babbf]" data-icon="InstagramLogo" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path>
                    </svg>
                  </div>
                </a>
              </div>
              <p className="text-[#9babbf] text-base font-normal leading-normal">@2024 AI Assistant. All rights reserved.</p>
            </footer>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;