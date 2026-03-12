import * as authService from "../services/authService.js";
import { findById } from "../models/usersModel.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export async function register(req, res, next) {
  try {
    const { email, full_name, password } = req.body;
    if (!email || !full_name || !password) {
      const err = new Error("email, full_name and password are required");
      err.status = 400;
      throw err;
    }
    const { token, user } = await authService.register(
      email,
      full_name,
      password,
    );
    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(201).json({ success: true, user });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      const err = new Error("email and password are required");
      err.status = 400;
      throw err;
    }
    const { token, user } = await authService.login(email, password);
    res.cookie("token", token, COOKIE_OPTIONS);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
}

export function logout(req, res) {
  res.clearCookie("token");
  res.json({ success: true });
}

export async function me(req, res, next) {
  try {
    const user = await findById(req.user.id);
    res.json({
      success: true,
      user: { id: user["ID"], email: user.email, full_name: user.full_name },
    });
  } catch (err) {
    next(err);
  }
}
