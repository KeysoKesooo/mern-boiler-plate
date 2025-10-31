import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const accessSecret = process.env.JWT_ACCESS_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if (!accessSecret || !refreshSecret) {
  throw new Error("JWT_ACCESS_SECRET or JWT_REFRESH_SECRET is not defined in .env");
}

// Force TypeScript to accept string | undefined
const accessOptions: SignOptions = {
  expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRES_IN) || 900, // 900 seconds = 15 minutes
};

const refreshOptions: SignOptions = {
  expiresIn: Number(process.env.REFRESH_TOKEN_EXPIRES_IN) || 604800, // 604800 seconds = 7 days
};

export const generateAccessToken = (payload: object): string => {
  return jwt.sign(payload, accessSecret, accessOptions);
};

export const generateRefreshToken = (payload: object): string => {
  return jwt.sign(payload, refreshSecret, refreshOptions);
};

export const verifyAccessToken = (token: string): JwtPayload | string => {
  return jwt.verify(token, accessSecret);
};

export const verifyRefreshToken = (token: string): JwtPayload | string => {
  return jwt.verify(token, refreshSecret);
};
