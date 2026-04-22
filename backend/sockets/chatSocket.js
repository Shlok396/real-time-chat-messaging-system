import { Message } from "../models/Message.js";

const activeUsers = new Map();
const messageQueues = new Map();
const processingQueue = new Set();
const deliveredClientMessages = new Set();

function getChatKey(sender, receiver) {
  return [sender, receiver].sort().join(":");
}

async function processQueue(io, chatKey) {
  if (processingQueue.has(chatKey)) {
    return;
  }

  processingQueue.add(chatKey);

  try {
    const queue = messageQueues.get(chatKey) ?? [];

    // FIFO queue preserves strict insertion order so messages appear in sequence.
    // Each dequeue operation is O(1), giving linear O(n) processing per batch.
    // This prevents race conditions where concurrent socket events could reorder or lose messages.
    while (queue.length > 0) {
      const payload = queue.shift();

      if (!payload) {
        continue;
      }

      if (payload.clientMessageId && deliveredClientMessages.has(payload.clientMessageId)) {
        continue;
      }

      const savedMessage = await Message.create({
        sender: payload.sender,
        receiver: payload.receiver,
        content: payload.content,
        clientMessageId: payload.clientMessageId ?? null,
      });

      if (payload.clientMessageId) {
        deliveredClientMessages.add(payload.clientMessageId);
      }

      io.to(payload.sender).emit("receiveMessage", savedMessage);
      io.to(payload.receiver).emit("receiveMessage", savedMessage);
    }

    messageQueues.set(chatKey, queue);
  } finally {
    processingQueue.delete(chatKey);
  }
}

export function setupChatSocket(io) {
  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      activeUsers.set(userId, socket.id);
      socket.join(userId);
      io.emit("onlineUsers", Array.from(activeUsers.keys()));
    });

    socket.on("sendMessage", async (payload) => {
      const { sender, receiver, content, clientMessageId } = payload;

      if (!sender || !receiver || !content) {
        return;
      }

      const chatKey = getChatKey(sender, receiver);
      const queue = messageQueues.get(chatKey) ?? [];

      queue.push({
        sender,
        receiver,
        content,
        clientMessageId,
      });

      messageQueues.set(chatKey, queue);
      await processQueue(io, chatKey);
    });

    socket.on("disconnect", () => {
      for (const [userId, socketId] of activeUsers.entries()) {
        if (socketId === socket.id) {
          activeUsers.delete(userId);
        }
      }

      io.emit("onlineUsers", Array.from(activeUsers.keys()));
    });
  });
}
