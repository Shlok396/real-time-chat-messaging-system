import { type FormEvent, useState } from "react";

interface MessageInputProps {
  onSend: (content: string) => void;
}

export default function MessageInput({ onSend }: MessageInputProps) {
  const [content, setContent] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) {
      return;
    }

    onSend(trimmed);
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 border-t border-slate-800 p-4">
      <input
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Type a message"
        className="h-11 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 text-sm text-white outline-none ring-violet-500 placeholder:text-slate-500 focus:ring-2"
      />
      <button
        type="submit"
        className="h-11 rounded-lg bg-violet-600 px-5 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        Send
      </button>
    </form>
  );
}
