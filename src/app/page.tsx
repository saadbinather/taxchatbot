"use client";
import { useState } from "react";
import {
  MessageCircle,
  ArrowUp,
  Bot,
  User,
  Sparkles,
  Send,
  Zap,
  Box,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSelector } from "../components/LanguageSelector";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

export default function Home() {
  const { t } = useLanguage();
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Get translated suggestion prompts
  const getTranslatedSuggestions = () => [
    t("suggestions.income_tax"),
    t("suggestions.tax_brackets"),
    t("suggestions.filing_status"),
    t("suggestions.deductions"),
    t("suggestions.child_credit"),
    t("suggestions.mortgage"),
    t("suggestions.how_to_file"),
    t("suggestions.tax_refund"),
  ];

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || prompt;
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!messageContent) setPrompt("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: content }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: t("error.message"),
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Header */}
      <header className="w-full py-2 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo on the left */}
            <div className="flex items-center gap-3">
              <img
                src="/image.png"
                alt="Stickball Logo"
                className="h-8 w-auto"
              />
            </div>

            {/* Centered title */}
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6 text-gray-600" />
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                  {t("header.title")}
                </h1>
                <p className="text-gray-600 text-xs">{t("header.subtitle")}</p>
              </div>
            </div>

            {/* Language selector on the right */}
            <div className="flex items-center">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {messages.length === 0 ? (
          // Welcome Screen
          <div className="flex-1 flex flex-col items-center justify-center px-6">
            <div className="w-full max-w-4xl flex flex-col items-center justify-center space-y-3">
              {/* Hero Section */}
              <div className="text-center space-y-4">
                <div className="relative">
                  <h2 className="text-4xl font-light text-gray-900 mb-2 tracking-wide">
                    {t("welcome.title")}
                  </h2>
                </div>
              </div>

              {/* Enhanced Search Bar */}
              <div className="w-full max-w-2xl">
                <form
                  className="w-full"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                >
                  <div className="relative group">
                    <div className="relative flex items-center bg-white border border-gray-300 rounded-2xl px-6 py-4 shadow-lg hover:border-gray-400 transition-all duration-300">
                      <input
                        type="text"
                        className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500 text-lg font-medium"
                        placeholder={t("input.placeholder")}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyPress={handleKeyPress}
                      />
                      <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                      >
                        <ArrowUp className="h-5 w-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* Enhanced Suggestion Prompts */}
              <div className="w-full max-w-5xl">
                <div className="flex flex-col gap-3 items-center">
                  {getTranslatedSuggestions().map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(prompt)}
                      className="text-gray-600 hover:text-blue-600 transition-colors duration-300 text-sm"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Enhanced Chat Interface
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <Box className="h-4 w-4 text-gray-600" />
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <div
                      className={`rounded-3xl p-4 ${
                        message.role === "user"
                          ? "text-white ml-auto w-full text-right bg-blue-600"
                          : "bg-gray-100 text-gray-900 max-w-[80%]"
                      }`}
                    >
                      <p className="text-base leading-relaxed whitespace-pre-wrap font-semibold">
                        {message.content}
                      </p>
                    </div>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Box className="h-4 w-4 text-gray-600" />
                  </div>
                  <div className="bg-gray-100 text-gray-900 rounded-3xl p-4">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced Input - Fixed Bottom */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-200">
              <div className="flex items-center justify-center">
                <form
                  className="w-full max-w-2xl"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                >
                  <div className="relative group">
                    <div className="relative flex items-center bg-white border border-gray-300 rounded-2xl px-6 py-4 shadow-lg hover:border-gray-400 transition-all duration-300">
                      <input
                        type="text"
                        className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500 text-lg font-medium"
                        placeholder={t("input.placeholder")}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={isLoading}
                      />
                      <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                      >
                        <ArrowUp className="h-5 w-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
