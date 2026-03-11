import { useState, useEffect, useRef } from "react";
import { FaTimes, FaPaperPlane } from "react-icons/fa";

function ChatBot({ closeChat }) {

  const [messages, setMessages] = useState([
    { text: "Hi 👋 I'm your assistant. Ask me about our services or company culture!", sender: "bot" }
  ]);

  const [input, setInput] = useState("");

  const chatRef = useRef(null);
  const bottomRef = useRef(null);

  const botKnowledge = {
    services:
      "We provide AI solutions, web development, cloud services, and data analytics to help businesses grow digitally.",
    culture:
      "Our company culture focuses on innovation, collaboration, continuous learning, and delivering high-quality solutions to clients.",
    contact:
      "You can contact us through our website contact form or email us at support@company.com.",
    default:
      "I'm here to help! You can ask about our services, company culture, or how we work."
  };

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        closeChat();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [closeChat]);

  // Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotResponse = (text) => {
    const message = text.toLowerCase();

    if (message.includes("service")) return botKnowledge.services;
    if (message.includes("culture") || message.includes("company"))
      return botKnowledge.culture;
    if (message.includes("contact")) return botKnowledge.contact;

    return botKnowledge.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };

    const botMessage = {
      text: getBotResponse(input),
      sender: "bot"
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">

      <div
        ref={chatRef}
        className="w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden"
      >

        {/* HEADER */}
        <div className="bg-blue-600 text-white p-4 flex justify-between items-center">

          <div>
            <p className="font-semibold text-lg">AI Assistant</p>
            <p className="text-xs opacity-80">Ask about our services</p>
          </div>

          <button
            onClick={closeChat}
            className="hover:bg-blue-700 p-2 rounded"
          >
            <FaTimes />
          </button>

        </div>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-3 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`px-4 py-2 rounded-lg text-sm max-w-[75%] ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border text-gray-700"
                }`}
              >
                {msg.text}
              </div>

            </div>
          ))}

          <div ref={bottomRef} />

        </div>

        {/* INPUT AREA */}
        <div className="p-3 border-t flex items-center gap-2">

          <input
            type="text"
            placeholder="Ask something..."
            className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />

          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
          >
            <FaPaperPlane size={14} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default ChatBot;