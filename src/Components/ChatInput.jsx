import { RiTelegram2Line } from "@remixicon/react";
import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");
    //  Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    onSend(input);
    setInput("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm"
    >
      <input
        type="text"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 outline-none text-gray-700 placeholder-gray-400"
      />

      <button
        type="submit"
        className="ml-3 px-4 py-1 bg-gray-300 rounded-full hover:bg-gray-400"
      >
        <RiTelegram2Line/>
      </button>
    </form>
  );
}