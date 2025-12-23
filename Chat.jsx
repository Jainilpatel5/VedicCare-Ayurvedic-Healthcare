import { useState } from "react";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      sender: "doctor",
      text: "Hello! How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { sender: "patient", text: input },
    ]);
    setInput("");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-12">
          <h1 className="text-2xl font-bold text-teal-800">
            Consultation Chat
          </h1>
          <p className="text-gray-600">
            Secure chat with your doctor
          </p>
        </div>
      </section>

      {/* ================= CHAT WINDOW ================= */}
      <section className="section">
        <div className="container max-w-3xl">
          <div className="card flex flex-col h-[500px]">
            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "patient"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`px-4 py-2 rounded-xl max-w-[70%] text-sm ${
                      msg.sender === "patient"
                        ? "bg-teal-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t p-4 flex gap-3">
              <input
                type="text"
                className="input flex-1"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                className="btn-primary px-6"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Chat;
