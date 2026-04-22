import { User } from "../models/User.js";

export async function createUser(req, res) {
  try {
    const { username, email } = req.body;

    if (!username || !email) {
      return res.status(400).json({ message: "username and email are required" });
    }

    const normalizedEmail = email.toLowerCase();
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = await User.create({
        username,
        email: normalizedEmail,
      });
    }

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create user", error: error.message });
  }
}

export async function getUsers(req, res) {
  try {
    const users = await User.find().sort({ username: 1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
}
