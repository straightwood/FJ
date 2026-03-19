"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [showHome, setShowHome] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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
        <div className="min-h-screen bg-white flex animate-fadeIn relative">
          {/* 左侧菜单栏 - 仅在电脑端显示 */}
          <nav className="hidden md:flex flex-col fixed left-0 top-0 h-full w-48 bg-white border-r border-gray-200 z-30">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-3xl font-bold font-serif text-black">废笺</h2>
            </div>
            <div className="flex-1 py-6">
              <button className="w-full text-left px-6 py-3 text-base font-medium text-black hover:bg-gray-50 transition-colors">
                我的
              </button>
              <button className="w-full text-left px-6 py-3 text-base font-medium text-black hover:bg-gray-50 transition-colors">
                文库
              </button>
              <button className="w-full text-left px-6 py-3 text-base font-medium text-black hover:bg-gray-50 transition-colors">
                推荐
              </button>
            </div>
          </nav>

          {/* 主内容区 */}
          <main className="flex-1 flex flex-col items-center pt-12 px-4 w-full md:ml-48">
            {/* 移动端：标题 + 搜索图标/搜索框 横向布局 */}
            <div className="md:hidden w-full flex items-start justify-between px-2 mb-4 ">
              {/* 左侧：废笺标题（展开时竖向排列） */}
              {/* <h1 className={`font-bold font-serif text-black transition-all duration-300 ${
                isSearchOpen
                  ? "flex flex-col text-xl leading-tight tracking-widest"
                  : "text-3xl"
              }`}>
                {isSearchOpen ? (
                  <>
                    <span>废</span>
                    <span>笺</span>
                  </>
                ) : "废笺"}
              </h1> */}
              <h1 className="md:hidden text-3xl font-bold font-serif text-black mb-6">废笺</h1>

              {/* 右侧：搜索区域 */}
              <div className="flex items-center gap-2">
                {/* 展开时显示搜索框 */}
                {isSearchOpen && (
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="搜索..."
                      autoFocus
                      className="w-full max-w-[500px] px-4 py-2 pl-9 border border-gray-300 rounded-full text-sm text-black placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-all duration-300"
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      <circle cx="11" cy="11" r="5" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
                )}

                {/* 搜索图标按钮 / 关闭按钮 */}
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={isSearchOpen ? "关闭搜索" : "打开搜索"}
                >
                  {isSearchOpen ? (
                    /* 关闭图标 */
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  ) : (
                    /* 搜索图标 */
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* 电脑端：右侧显示搜索 */}
            <div className="hidden md:flex flex-col justify-end w-full pr-10 ">
              {/* 右侧：搜索区域 */}
              <div className="flex justify-end gap-2 ">
                <div className="relative">
                    <input
                      type="text"
                      placeholder="搜索..."
                      autoFocus
                      className="md:w-80 max-w-[500px] px-4 py-2 pl-9 border border-gray-300 rounded-full text-sm text-black placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-all duration-300"
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      <circle cx="11" cy="11" r="5" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
              </div>
            </div>

          </main>

          {/* 底部固定菜单栏 - 仅在手机端显示 */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
            <div className="flex justify-around items-center py-3">
              <button className="flex-1 py-2 text-center text-base font-medium text-black hover:bg-gray-50 transition-colors rounded-lg mx-1">
                推荐
              </button>
              <button className="flex-1 py-2 text-center text-base font-medium text-black hover:bg-gray-50 transition-colors rounded-lg mx-1">
                文库
              </button>
              <button className="flex-1 py-2 text-center text-base font-medium text-black hover:bg-gray-50 transition-colors rounded-lg mx-1">
                我的
              </button>
            </div>
          </nav>

          {/* 手机端占位符，防止内容被底部菜单遮挡 */}
          <div className="h-16 md:hidden" />

        </div>
      )}
    </>
  );
}
