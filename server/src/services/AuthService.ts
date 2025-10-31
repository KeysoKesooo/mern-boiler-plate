import { User } from "../models/userModel";
import bcrypt from "bcryptjs";

interface LoginResult {
  user: any;
}

export const registerUser = async (name: string, email: string, password: string) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const user = new User({ name, email, password });
  await user.save();

  return user;
};

export const loginUser = async (email: string, password: string): Promise<LoginResult> => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  return { user };
};
