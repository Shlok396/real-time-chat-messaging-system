import type { Message, User } from "../types/chat";
import { useAutoScroll } from "../hooks/useAutoScroll";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

interface ChatWindowProps {
  currentUser: User;
  activePeer: User | null;
  messages: Message[];
  onSend: (content: string) => void;
}

export default function ChatWindow({ currentUser, activePeer, messages, onSend }: ChatWindowProps) {
  const scrollRef = useAutoScroll(messages.length);

  if (!activePeer) {
    return (
      <section className="flex flex-1 items-center justify-center bg-slate-900">
        <p className="text-slate-400">Pick a contact from the list to begin chatting.</p>
      </section>
    );
  }

  return (
    <section className="flex flex-1 flex-col bg-slate-900">
      <header className="border-b border-slate-800 px-6 py-4">
        <h3 className="text-base font-semibold text-white">{activePeer.username}</h3>
        <p className="text-xs text-slate-400">Direct message</p>
      </header>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5 md:px-6">
        {messages.map((message) => (
          <MessageBubble
            key={message._id}
            message={message}
            isOwnMessage={message.sender === currentUser._id}
          />
        ))}
      </div>

      <MessageInput onSend={onSend} />
    </section>
  );
}
