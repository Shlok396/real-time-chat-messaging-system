import type { Message } from "../types/chat";

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

export default function MessageBubble({ message, isOwnMessage }: MessageBubbleProps) {
  const date = new Date(message.createdAt);
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm text-white ${
          isOwnMessage ? "bg-violet-600" : "bg-slate-700"
        }`}
      >
        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        <p className="mt-1 text-right text-[11px] text-slate-200/90">{time}</p>
      </div>
    </div>
  );
}
