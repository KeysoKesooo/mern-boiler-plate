import { User, IUser } from "../models/userModel";
import bcrypt from "bcryptjs";
import { registerDto } from "../dto/authDto";

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export const register = async (data: RegisterData): Promise<IUser> => {
  const dto = registerDto(data);

  const existingUser = await User.findOne({ email: dto.email });
  if (existingUser) throw new Error("Email already exists");

  const hashedPassword = await bcrypt.hash(dto.password, 10);

  // 👇 role is set internally — user cannot inject it
  const user = new User({
    ...dto,
    password: hashedPassword,
    role: "user", // default role
  });

  return await user.save();
};
