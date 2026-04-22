import { Message } from "../models/Message.js";

export async function getChatHistory(req, res) {
  try {
    const { userId, peerId } = req.query;

    if (!userId || !peerId) {
      return res.status(400).json({ message: "userId and peerId are required" });
    }

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: peerId },
        { sender: peerId, receiver: userId },
      ],
    }).sort({ createdAt: 1 });

    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch history", error: error.message });
  }
}
