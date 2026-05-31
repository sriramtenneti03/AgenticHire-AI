import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "development-secret", {
    expiresIn: "7d"
  });
}

export async function signup(payload) {
  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    const error = new Error("Email is already registered");
    error.status = 409;
    throw error;
  }

  const password = await bcrypt.hash(payload.password, 12);
  const user = await User.create({ ...payload, password });
  return {
    token: signToken(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  };
}

export async function login(payload) {
  const user = await User.findOne({ email: payload.email });
  const valid = user ? await bcrypt.compare(payload.password, user.password) : false;
  if (!valid) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  return {
    token: signToken(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  };
}
