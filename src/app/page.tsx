"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [displayText, setDisplayText] = useState("");
  const [showHome, setShowHome] = useState(false);
  const [hideIntro, setHideIntro] = useState(false);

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
        <div className="flex min-h-screen items-center justify-center bg-white font-sans dark:bg-black animate-fadeIn">
          
          
          {/* <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={100}
              height={20}
              priority
            />
            <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
              <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                To get started, edit the page.tsx file.
              </h1>
              <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Looking for a starting point or more instructions? Head over to{" "}
                <a
                  href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                  className="font-medium text-zinc-950 dark:text-zinc-50"
                >
                  Templates
                </a>{" "}
                or the{" "}
                <a
                  href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                  className="font-medium text-zinc-950 dark:text-zinc-50"
                >
                  Learning
                </a>{" "}
                center.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
              <a
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
                href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  className="dark:invert"
                  src="/vercel.svg"
                  alt="Vercel logomark"
                  width={16}
                  height={16}
                />
                Deploy Now
              </a>
              <a
                className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
                href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Documentation
              </a>
            </div>
          </main> */}
        </div>
      )}
    </>
  );
}
