"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [showHome, setShowHome] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const text = "废笺";
    let currentIndex = 0;

    // 打字效果：逐字显示
    const typeInterval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        // 打字完成后停留2秒，然后切换到首页
        setTimeout(() => {
          setHideIntro(true);
          setTimeout(() => {
            setShowHome(true);
          }, 300); // 等待淡出动画完成
        }, 300);
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, []);

  return (
    <>
      {/* 打字界面 */}
      {!showHome && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-300 ${
            hideIntro ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex items-center text-6xl font-bold font-serif text-black sm:text-7xl md:text-8xl">
            <span>{displayText}</span>
            <span className="ml-1 animate-blink text-black">|</span>
          </div>
        </div>
      )}

      {/* 首页内容 */}
      {showHome && (
        <div className="min-h-screen bg-white flex flex-col animate-fadeIn relative">
          {/* 顶部栏 - 标题 + 菜单按钮 */}
          <header className="relative flex items-center justify-center p-6">
            <h1 className="text-3xl font-bold font-serif text-black">
              废笺
            </h1>
            {/* <button
              onClick={() => setIsMenuOpen(true)}
              className="absolute right-6 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="打开菜单"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-black"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button> */}
          </header>

          {/* 中间内容区 - 废笺标题和搜索栏 */}
          <main className="flex flex-col items-center pt-16 pb-8">
            <div className="relative w-full max-w-md px-4">
              <input
                type="text"
                placeholder="搜索..."
                className="w-full px-5 py-3 pl-12 border border-gray-200 rounded-full text-black placeholder-gray-400 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-all"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute left-8 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
          </main>

          {/* 下方留白区域 */}
          <div className="flex-1 min-h-[400px]" />

          {/* 遮罩层 */}
          {isMenuOpen && (
            <div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            />
          )}

          {/* 右侧菜单抽屉 */}
          <aside
            className={`fixed right-0 top-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* 菜单头部 */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-black">菜单</h2>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="关闭菜单"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-black"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* 菜单项 */}
            <nav className="p-4">
              <ul className="space-y-2">
                <li>
                  <button className="w-full text-left px-4 py-3 rounded-lg text-black hover:bg-gray-100 transition-colors">
                    首页
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-4 py-3 rounded-lg text-black hover:bg-gray-100 transition-colors">
                    关于
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-4 py-3 rounded-lg text-black hover:bg-gray-100 transition-colors">
                    设置
                  </button>
                </li>
                <li>
                  <button className="w-full text-left px-4 py-3 rounded-lg text-black hover:bg-gray-100 transition-colors">
                    帮助
                  </button>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
