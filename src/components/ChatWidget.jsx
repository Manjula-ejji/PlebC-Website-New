import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi there! How can we help you today? Feel free to ask about our tele-robotic ultrasound technology or diagnostic services.',
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText.trim(),
      time: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate reply from PlebC support
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Thank you for your message! Our team at PlebC Innovations has received your note and will be in touch shortly.',
          time: 'Just now'
        }
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-[18px] right-[20px] z-50">
      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="mb-4 w-[340px] sm:w-[380px] h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#54329E] text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1.5">
                <img
                  src="/assets/home/logo_cropped.png"
                  alt="PlebC"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div>
                <h4 className="font-montserrat text-[15px] font-semibold">PlebC Team</h4>
                <p className="text-[12px] text-purple-100">We'll reply as soon as we can</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-purple-100 hover:text-white transition p-1"
              aria-label="Close Chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8f9fa] text-[14px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#54329E] text-white rounded-tr-none'
                      : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-gray-100 flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-full text-[14px] focus:outline-none focus:ring-1 focus:ring-[#54329E]"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#54329E] hover:bg-[#452785] text-white rounded-full transition flex items-center justify-center cursor-pointer"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button matching Wix Chat */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center space-x-3 bg-[#54329E] hover:bg-[#452785] text-white min-w-[176px] sm:min-w-[196px] h-[50px] sm:h-[56px] px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer font-montserrat text-[15px] sm:text-[16px] font-normal tracking-[0.02em]"
        aria-label="Open chat"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="flex-shrink-0"
        >
          <path
            d="M12 2.5C6.477 2.5 2 6.306 2 11c0 2.668 1.448 5.048 3.712 6.608-.165 1.432-.78 2.776-1.608 3.816a.48.48 0 0 0 .465.775c1.995-.278 3.738-1.055 5.025-1.998.774.195 1.584.299 2.406.299 5.523 0 10-3.806 10-8.5s-4.477-8.5-10-8.5Z"
            fill="#FFFFFF"
          />
          <rect x="7.5" y="8.8" width="9" height="1.6" rx="0.8" fill="#54329E" />
          <rect x="7.5" y="11.9" width="6.2" height="1.6" rx="0.8" fill="#54329E" />
        </svg>
        <span>Let's Chat!</span>
      </button>
    </div>
  );
}
