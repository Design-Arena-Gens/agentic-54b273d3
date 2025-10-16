"use client";

import { useState, FormEvent, useRef, useEffect } from "react";

type Message = {
  text: string;
  sender: "user" | "agent";
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    // Add a welcome message from the agent when the component mounts
    setMessages([
      {
        text: "سلام! من یک ایجنت هستم. چه کاری میتونم براتون انجام بدم؟",
        sender: "agent",
      },
    ]);
  }, []);


  const getAgentResponse = (userInput: string): string => {
    const lowerCaseInput = userInput.toLowerCase();
    if (lowerCaseInput.includes("سلام")) {
      return "سلام! من یک ایجنت هستم. چه کاری میتونم براتون انجام بدم؟";
    } else if (lowerCaseInput.includes("چه کارایی میکنی")) {
      return "من میتونم به شما در انجام وظایف مختلف کمک کنم. در حال حاضر، من یک نمونه ساده هستم.";
    } else if (lowerCaseInput.includes("خوبی")) {
        return "ممنون، من خوبم. شما چطورید؟";
    } else {
      return "متاسفانه متوجه نشدم. میشه لطفا دوباره سوالتون رو مطرح کنید؟";
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = { text: inputValue, sender: "user" };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    const agentResponse: Message = {
      text: getAgentResponse(inputValue),
      sender: "agent",
    };

    setTimeout(() => {
      setMessages((prevMessages) => [...prevMessages, agentResponse]);
    }, 500);

    setInputValue("");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-2xl flex flex-col h-[90vh] border rounded-lg shadow-lg bg-white dark:bg-gray-800">
        <div className="p-4 border-b dark:border-gray-700">
          <h1 className="text-xl font-bold text-center text-gray-800 dark:text-white">
            چت با ایجنت
          </h1>
        </div>
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="flex flex-col gap-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-2 rounded-lg max-w-xs lg:max-w-md ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
        <div className="p-4 border-t dark:border-gray-700">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="پیام خود را بنویسید..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              ارسال
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
