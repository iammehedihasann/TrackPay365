import { findOne } from "../models/User";
import { sign } from "jsonwebtoken";

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    // 1️⃣ Basic validation
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // 2️⃣ Find user and include password if hidden
    const user = await findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3️⃣ Check password
    const match = await user.comparePassword(password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 4️⃣ Generate token
    const token = sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET || "devsecret",
      { expiresIn: "8h" }
    );

    // 5️⃣ Response
    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
