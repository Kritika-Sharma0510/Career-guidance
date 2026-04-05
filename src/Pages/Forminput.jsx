import { useState } from "react";
import ChatInput from "../Components/ChatInput";
import ChatMessage from "../Components/ChatMessage";
import { sendMessageToGemini } from "../Services/gemini.js";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (message) => {
    setQuestion(message);
    setAnswer("");
    setLoading(true);

    const res = await sendMessageToGemini(message);
    setAnswer(res);
    setLoading(false);
  };

  return (
    <div className="h-screen flex flex-col bg-[#f5f2ef]">
      <div className="px-6 py-4 border-b font-semibold">
        Career Advisor
      <p className="text-sm text-gray-500"> 🟢Online </p>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col">
  
        {!question && !loading && !answer && (
          <div className="flex flex-1 items-center justify-center text-center">
            <div>
              <p className="text-[80px] mb-4">
              ✨
            </p>
              <h1 className="text-2xl font-bold mb-3 font-serif">
                Welcome to CareerAI
              </h1>
              <p className="text-gray-600 max-w-md font-serif">
                I'm your personal career strategist. Tell me about your current role,
                where you want to be, or ask for advice on resumes and interviews.
              </p>
            </div>
          </div>
        )}
        {question && <ChatMessage text={question} type="question" />}
        
        {loading && (
          <div className="text-gray-500 text-sm mt-2">
            Thinking...
          </div>
        )}

        {answer && <ChatMessage text={answer} type="answer" />}
      </div>
      <div className="p-4 border-t">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}