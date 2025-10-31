import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/AuthService";
import { loginDto, registerDto, userResponseDto } from "../dto/authDto";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt";

/**
 * Register user
 */
export const register = async (req: Request, res: Response) => {
  try {
    const data = registerDto(req.body);

    // Validate password: at least 1 uppercase, 1 number, 6+ chars
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(data.password)) {
      return res.status(400).json({
        message: "Password must be at least 6 chars, contain 1 uppercase letter and 1 number",
      });
    }

    await registerUser(data.name, data.email, data.password);

    res.status(201).json({ message: "User registered successfully" });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Login user
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { user } = await loginUser(email, password);

    // ✅ Use the DTO function correctly
    const payload = userResponseDto(user);

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // set secure cookies (optional for frontend auth)
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ✅ Return both token + user info
    res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user: payload,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


/**
 * Refresh token
 */
export const refresh = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

    const payload: any = verifyRefreshToken(refreshToken);
    const user = await import("../models/userModel").then(mod => mod.User.findById(payload.id));
    if (!user) return res.status(401).json({ message: "User not found" });

    const accessToken = generateAccessToken({ id: user._id.toString(), email: user.email });
    res.cookie("accessToken", accessToken, { httpOnly: true, secure: process.env.COOKIE_SECURE === "true", sameSite: "strict", maxAge: 15 * 60 * 1000 });

    res.status(200).json({ message: "Access token refreshed", user: userResponseDto(user) });
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

/**
 * Logout user
 */
export const logout = (req: Request, res: Response) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "strict",
    path: "/", // important
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "strict",
    path: "/", // important
  });

  res.status(200).json({ message: "Logged out successfully" });
};
