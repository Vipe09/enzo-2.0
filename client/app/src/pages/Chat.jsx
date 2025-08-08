import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { text: "Ciao! Sono Enzo. Come posso aiutarti oggi?", sender: "enzo" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");

    // Risposta finta di Enzo (mock)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: input, sender: "user" },
        { text: "Risposta di esempio di Enzo", sender: "enzo" }
      ]);
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-900 text-white">
      <div className="flex-1 overflow-auto p-4 space-y-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-xl max-w-[75%] ${
              msg.sender === "enzo" ? "bg-blue-600 self-start" : "bg-green-500 self-end"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="p-4 flex gap-2 bg-neutral-800">
        <input
          className="flex-1 p-2 rounded-xl text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Scrivi qui..."
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
        >
          Invia
        </button>
      </div>
    </div>
  );
}