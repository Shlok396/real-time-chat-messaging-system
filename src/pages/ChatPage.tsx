import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import ChatWindow from "../components/ChatWindow";
import OnlineUsersList from "../components/OnlineUsersList";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { socket } from "../services/socket";
import type { Message, User } from "../types/chat";

export default function ChatPage() {
  const { currentUser, users, logout } = useAuth();
  const [activePeer, setActivePeer] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);

  const availableUsers = useMemo(
    () => users.filter((user) => user._id !== currentUser?._id),
    [users, currentUser?._id],
  );

  useEffect(() => {
    if (!activePeer && availableUsers.length > 0) {
      setActivePeer(availableUsers[0]);
    }
  }, [availableUsers, activePeer]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    socket.connect();
    socket.emit("join", currentUser._id);

    const handleReceiveMessage = (incoming: Message) => {
      setMessages((prev) => {
        if (prev.some((item) => item._id === incoming._id)) {
          return prev;
        }

        const isRelevant =
          activePeer &&
          ((incoming.sender === currentUser._id && incoming.receiver === activePeer._id) ||
            (incoming.sender === activePeer._id && incoming.receiver === currentUser._id));

        if (!isRelevant) {
          return prev;
        }

        return [...prev, incoming];
      });
    };

    const handleOnlineUsers = (onlineUsers: string[]) => {
      setOnlineUserIds(onlineUsers);
    };

    socket.on("receiveMessage", handleReceiveMessage);
    socket.on("onlineUsers", handleOnlineUsers);

    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
      socket.off("onlineUsers", handleOnlineUsers);
      socket.disconnect();
    };
  }, [currentUser, activePeer]);

  useEffect(() => {
    const loadHistory = async () => {
      if (!currentUser || !activePeer) {
        return;
      }

      const response = await api.get<Message[]>("/messages/history", {
        params: {
          userId: currentUser._id,
          peerId: activePeer._id,
        },
      });
      setMessages(response.data);
    };

    void loadHistory();
  }, [currentUser, activePeer]);

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  const handleSend = (content: string) => {
    if (!activePeer) {
      return;
    }

    socket.emit("sendMessage", {
      sender: currentUser._id,
      receiver: activePeer._id,
      content,
      clientMessageId: crypto.randomUUID(),
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-slate-800 px-4 py-4 md:px-6">
        <div>
          <h1 className="text-xl font-bold">Pulse Chat</h1>
          <p className="text-xs text-slate-400">Logged in as {currentUser.username}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200 transition hover:bg-slate-800"
        >
          Logout
        </button>
      </header>

      <section className="flex h-[calc(100vh-73px)] flex-col md:flex-row">
        <OnlineUsersList
          users={availableUsers}
          activeUserId={activePeer?._id ?? null}
          onlineUserIds={onlineUserIds}
          onSelect={setActivePeer}
        />
        <ChatWindow
          currentUser={currentUser}
          activePeer={activePeer}
          messages={messages}
          onSend={handleSend}
        />
      </section>
    </main>
  );
}
