import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findByEmail } from "../models/usersModel.js";

function signToken(id, email) {
  return jwt.sign({ id, email }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function register(email, full_name, password) {
  const existing = await findByEmail(email);
  if (existing) {
    const err = new Error("Email already in use");
    err.status = 409;
    throw err;
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser(email, full_name, hashedPassword);
  const token = signToken(user.ID, user.email);
  return {
    token,
    user: { id: user.ID, email: user.email, full_name: user.full_name },
  };
}

export async function login(email, password) {
  const user = await findByEmail(email);
  if (!user) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }
  const token = signToken(user.ID, user.email);
  return {
    token,
    user: { id: user.ID, email: user.email, full_name: user.full_name },
  };
}
