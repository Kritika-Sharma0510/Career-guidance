export default function ChatMessage({ text, type = "answer" }) {
  //  Remove unwanted symbols (*, #, etc.)
  const cleanText = text.replace(/[\*\#\$%\?]/g, "");

  //  Split lines
  const lines = cleanText.split("\n").filter((l) => l.trim() !== "");

  return (
    <div
      className={`w-full flex ${
        type === "question" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-xl px-5 py-4 rounded-2xl shadow-sm ${
          type === "question"
            ? "bg-[#6b5c53] text-white"
            : "bg-white border border-gray-200 text-gray-800"
        }`}
      >
        <div className="space-y-3">
          {lines.map((line, i) => {
            const trimmed = line.trim();

            //  Heading detection
            const isHeading =
              trimmed === trimmed.toUpperCase() ||
              trimmed.endsWith(":");

            return isHeading ? (
              <div key={i} className="pt-2">
                <p className="font-semibold text-lg mb-1">{trimmed}</p>
                <div className="border-b border-gray-300"></div>
              </div>
            ) : (
              <p key={i} className="leading-relaxed">
                {trimmed}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}