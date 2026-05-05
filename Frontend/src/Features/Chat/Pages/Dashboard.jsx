import React, { useEffect, useState } from "react";
import { useChat } from "../hooks/useChat";
import { useSelector, useDispatch } from "react-redux";
import ReactMarkdown from "react-markdown";
import { setCurrentChatId } from "../chat.slices";
import { bg } from "zod/locales";

const Dashboard = () => {
  const dispatch = useDispatch();
  const chat = useChat();

  const [isDark, setIsDark] = useState(true);
  const [message, setMessage] = useState("");

  const { user } = useSelector((state) => state.auth);
  const { geminiChat, currentChatId, chatTitle } = useSelector(
    (state) => state.chat,
  );

  // 🔥 default dark
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    chat.initializeSocketConnection();
    chat.handleGetChats();
  }, []);

  // 🔥 THEME TOGGLE (FIXED)
  const handleThemeToggle = (e) => {
    const x = e.clientX;
    const y = e.clientY;

    const circle = document.createElement("div");
    circle.style.position = "fixed";
    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;
    circle.style.width = "0px";
    circle.style.height = "0px";
    circle.style.borderRadius = "50%";
    circle.style.background = isDark ? "#ffffff" : "#000000";
    circle.style.transform = "translate(-50%, -50%)";
    circle.style.zIndex = "9999";
    circle.style.transition = "all 1s ease";

    document.body.appendChild(circle);

    requestAnimationFrame(() => {
      circle.style.width = "3500px";
      circle.style.height = "3500px";
    });

    setTimeout(() => {
      document.documentElement.classList.toggle("dark");
      setIsDark((prev) => !prev);
    }, 200);

    setTimeout(() => {
      circle.remove();
    }, 700);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) return;

    await chat.handleSendMessages(message, currentChatId);
    setMessage("");
  }

  return (
    <div className="flex h-screen  bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
      {/* 🔥 Sidebar */}
      <div className="w-54 bg-white dark:bg-black border-r border-zinc-800 hidden md:flex flex-col px-3 py-4">
        {/* Top */}
        <div className="space-y-4">
          <div className="text-sm bg-zinc-100 border border-gray-800 dark:bg-zinc-900 px-3 py-2 rounded-lg">
            <input
              className=" inp w-full text-black dark:text-amber-50  h-full outline-none text-[16px]"
              type="text"
              placeholder="⌕ search"
            />
          </div>
          <div className="text-sm flex hover:bg-gray-800/40 p-2 rounded-sm gap-2 text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer">
            <button>
              <svg
                className="h-4 w-4 "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM13 12H17V14H11V7H13V12Z"></path>
              </svg>
            </button>
            <p className="dark:text-gray-300 text-black">Chats</p>
          </div>
          <div className="flex px-1 items-center gap-1">
            {" "}
            <button>
              <svg
                className="h-4 w-4 text-gray-800 dark:text-gray-200"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"></path>
              </svg>{" "}
            </button>
            <button>
              {" "}
              <p className="text-base text-gray-800 dark:text-gray-300">
                New Chat
              </p>
            </button>
          </div>
        </div>

        {/* Recent */}
        <div className="mt-5 text-base px-2 text-gray-800 dark:text-zinc-400">
          RECENT
        </div>

        <div className="mt-2  overflow-y-auto flex-1">
          {chatTitle.map((chatt, i) => (
            <div
              key={i}
              onClick={async () => {
                dispatch(setCurrentChatId(chatt._id));
                await chat.handleGetMessage(chatt._id);
              }}
              className={`flex justify-between   py-2 px-2 rounded-[5px]  items-center text-base text-gray-800 dark:text-zinc-300 cursor-pointer ${
                currentChatId == chatt._id
                  ? "dark:bg-blue-500/20 bg-blue-400 text-white"
                  : ""
              }`}
            >
              <span className="truncate">{chatt.title}</span>

              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  await chat.handleDeleteChats(chatt._id);
                  await chat.handleGetChats();
                }}
              >
                <svg
                  className="h-5 w-5 hover:text-red-400 active:scale-95"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM9 11V17H11V11H9ZM13 11V17H15V11H13ZM9 4V6H15V4H9Z"></path>
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-auto border-t border-zinc-800 pt-3 space-y-3">
          <button
            onClick={handleThemeToggle}
            className="text-sm text-zinc-500 hover:text-black dark:hover:text-white"
          >
            {isDark ? (
              <div className="flex gap-1">
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"></path>
                </svg>
                <span>Light Mode</span>
              </div>
            ) : (
              <div className="flex gap-1">
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.3807 2.01886C9.91573 3.38768 9 5.3369 9 7.49999C9 11.6421 12.3579 15 16.5 15C18.6631 15 20.6123 14.0843 21.9811 12.6193C21.6613 17.8537 17.3149 22 12 22C6.47715 22 2 17.5228 2 12C2 6.68514 6.14629 2.33869 11.3807 2.01886Z"></path>
                </svg>
                <span>Dark Mode</span>
              </div>
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-zinc-400 uppercase dark:bg-zinc-700 flex items-center justify-center">
              {user?.username?.[0]}
            </div>
            <div className="text-sm">{user?.username}</div>
            <button>
              <svg
                className="h-5 w-5 text-gray-600"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20 17H22V19H2V17H4V10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10V17ZM18 17V10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10V17H18ZM9 21H15V23H9V21Z"></path>
              </svg>
            </button>
            <button>
              <svg
                className="h-5 w-5 text-gray-600"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M5 22C4.44772 22 4 21.5523 4 21V3C4 2.44772 4.44772 2 5 2H19C19.5523 2 20 2.44772 20 3V6H18V4H6V20H18V18H20V21C20 21.5523 19.5523 22 19 22H5ZM18 16V13H11V11H18V8L23 12L18 16Z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4">
        {geminiChat.length === 0 ? (
          <>
            <div className="flex items-center justify-center">
              {" "}
              <button>
                {" "}
                <svg
                  className="h-20 w-20 pb-5 text-zinc-500 dark:text-zinc-300"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M5.73486 2L11.4299 7.24715V7.24595V2.01211H12.5385V7.27063L18.2591 2V7.98253H20.6078V16.6118H18.2663V21.9389L12.5385 16.9066V21.9967H11.4299V16.9896L5.74131 22V16.6118H3.39258V7.98253H5.73486V2ZM10.5942 9.0776H4.50118V15.5167H5.73992V13.4856L10.5942 9.0776ZM6.84986 13.9715V19.5565L11.4299 15.5225V9.81146L6.84986 13.9715ZM12.5704 15.4691L17.1577 19.4994V16.6118H17.1518V13.9663L12.5704 9.80608V15.4691ZM18.2663 15.5167H19.4992V9.0776H13.4516L18.2663 13.4399V15.5167ZM17.1505 7.98253V4.51888L13.3911 7.98253H17.1505ZM10.6028 7.98253L6.84346 4.51888V7.98253H10.6028Z"></path>
                </svg>
              </button>
              <h1 className="md:text-7xl text-6xl font-light text-zinc-500 dark:text-zinc-300 mb-6">
                Perplexity
              </h1>
            </div>

            <div className="flex gap-3 mb-6 flex-wrap justify-center">
              {["Trending Tech", "Startups", "AI Tools", "Gadgets"].map(
                (tag) => (
                  <div
                    key={tag}
                    className="px-4 py-1.5 border border-zinc-300 dark:border-zinc-800 rounded-full text-sm text-zinc-500 hover:text-black dark:hover:text-white cursor-pointer"
                  >
                    {tag}
                  </div>
                ),
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="w-full max-w-2xl bg-gray-200 dark:bg-[#111] border border-zinc-300 dark:border-zinc-800 rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <input
                type="text"
                placeholder="Ask anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 text-xl  bg-transparent outline-none"
              />
              <button className="active:scale-95">
                <svg
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.5 1.34558C3.58425 1.34558 3.66714 1.36687 3.74096 1.40747L22.2034 11.5618C22.4454 11.6949 22.5337 11.9989 22.4006 12.2409C22.3549 12.324 22.2865 12.3924 22.2034 12.4381L3.74096 22.5924C3.499 22.7255 3.19497 22.6372 3.06189 22.3953C3.02129 22.3214 3 22.2386 3 22.1543V1.84558C3 1.56944 3.22386 1.34558 3.5 1.34558ZM5 4.38249V10.9999H10V12.9999H5V19.6174L18.8499 11.9999L5 4.38249Z"></path>
                </svg>
              </button>
            </form>

            <div className="mt-8 space-y-3 text-sm text-zinc-400 text-center">
              <p>Summarize this: TechCrunch...</p>
              <p>Tell me more about Tech...</p>
              <p>Top 5 programming news today?</p>
            </div>
          </>
        ) : (
          <>
            <div className="w-full max-w-3xl flex-1 overflow-y-auto py-6 space-y-4">
              {geminiChat.map((msg, i) => (
                <div
                  key={i}
                  className={` flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-tl-xl rounded-b-xl ${
                      msg.role === "user"
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "bg-gray-300 text-black dark:bg-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full max-w-2xl mb-4">
              <form
                onSubmit={handleSubmit}
                className="flex items-center bg-gray-200 dark:bg-[#111] border border-zinc-300 dark:border-zinc-800 rounded-full px-4 py-3"
              >
                <input
                  type="text"
                  placeholder="Ask anything..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1  text-xl bg-transparent outline-none"
                />
                <button className="active:scale-95">
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3.5 1.34558C3.58425 1.34558 3.66714 1.36687 3.74096 1.40747L22.2034 11.5618C22.4454 11.6949 22.5337 11.9989 22.4006 12.2409C22.3549 12.324 22.2865 12.3924 22.2034 12.4381L3.74096 22.5924C3.499 22.7255 3.19497 22.6372 3.06189 22.3953C3.02129 22.3214 3 22.2386 3 22.1543V1.84558C3 1.56944 3.22386 1.34558 3.5 1.34558ZM5 4.38249V10.9999H10V12.9999H5V19.6174L18.8499 11.9999L5 4.38249Z"></path>
                  </svg>
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
